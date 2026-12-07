use std::collections::HashMap;
use skillratings::{Outcomes, glicko2::{Glicko2Rating, glicko2}};

use crate::{constants::{FULL_VALUE_GLICKO2_CONFIG,HALF_VALUE_GLICKO2_CONFIG, QUARTER_VALUE_GLICKO2_CONFIG}, database::Database, startgg_v2::TournamentSet, };

#[derive(Clone, Copy)]
pub struct Confidence(pub i64);

impl Confidence {
    #[inline]
    pub fn new() -> Self {
        Confidence(0)
    }

    pub fn from(v:i64) -> Self {
        Confidence(v)
    }

    #[inline]
    pub fn update(&self) -> Confidence {
        if self.0 != 100 {
            return Confidence(self.0 + 1);
        }

        return Confidence(100)
    }
}

pub struct Elo {
    users: HashMap<i64,(Confidence,Glicko2Rating)>
}

impl Elo {
    pub fn new() -> Self {
        return Self {
            users: HashMap::new(),
        }
    }



    pub async fn update_player_elo(&mut self, t:&TournamentSet,database:&Database) {
        let outcome;
        let mut updated = false;
        
        let _repeat_count = std::cmp::max(
            t.standings[0].score - t.standings[1].score,
            t.standings[1].score - t.standings[0].score
        );

        // println!("{} - {} Score Difference: {repeat_count}",t.standings[0].id,t.standings[1].id);

        if t.standings[0].has_won {
            outcome = Outcomes::WIN;
        }
        else {
            outcome = Outcomes::LOSS;
        }

        for i in &t.standings {
            if !self.users.contains_key(&i.id) {
                self.users.insert(i.id, (Confidence::new(),Glicko2Rating::default()));
            }
        }
        for _ in 0..1 {

            let player_1_elo = &self.users.get(&t.standings[0].id).unwrap().1;
            let player_2_elo = &self.users.get(&t.standings[1].id).unwrap().1;

            let (new_player_1, new_player_2) = match t.weight {
                crate::startgg_v2::DecayState::FullValue => {
                    glicko2(
                        player_1_elo,
                player_2_elo,
                        &outcome,
                        &FULL_VALUE_GLICKO2_CONFIG
                    )
                },
                crate::startgg_v2::DecayState::HalfValue => {
                    glicko2(
                        player_1_elo,
                        player_2_elo,
                        &outcome,
                        &HALF_VALUE_GLICKO2_CONFIG
                    )
                },
                crate::startgg_v2::DecayState::QuaterValue => {
                    glicko2(
                        player_1_elo,
                        player_2_elo,
                        &outcome,
                        &QUARTER_VALUE_GLICKO2_CONFIG
                    )
                },
            };


            database.commit_elo_change(
                t.standings[0].id,
                t.standings[1].id,
                *player_1_elo,
                new_player_1,
                crate::database::DatabasePlatformEnum::StartGG
            ).await;

            database.commit_elo_change(
                t.standings[1].id,
                t.standings[0].id,
                *player_2_elo,
                new_player_2,
                crate::database::DatabasePlatformEnum::StartGG
            ).await;

            let confidence_p1;
            let confidence_p2;
    
            if updated == false {
                confidence_p1 = self.users.get(&t.standings[0].id).unwrap().0.update().clone();
                confidence_p2 = self.users.get(&t.standings[1].id).unwrap().0.update().clone();
                updated = true;
            }
            else {
                confidence_p1 = self.users.get(&t.standings[0].id).unwrap().0.clone();
                confidence_p2 = self.users.get(&t.standings[1].id).unwrap().0.clone();
            }

            *self.users.get_mut(&t.standings[0].id).unwrap() = (confidence_p1,new_player_1);
            *self.users.get_mut(&t.standings[1].id).unwrap() = (confidence_p2,new_player_2);        
        }
    }

    #[allow(unused)]
    pub fn print_stats(&self) {
        println!("Individual Players: {}",self.users.len());

        for i in &self.users {
            println!("Player Id: {}",i.0);
            println!("ELO: {}",i.1.1.rating);
            println!("");
        }
    }

    pub fn get_users(&self) -> HashMap<i64, (Confidence,Glicko2Rating)> {
        return self.users.clone();
    }
}
