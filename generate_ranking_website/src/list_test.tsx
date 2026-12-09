
export const DATE_CREATED = "2026/11/30"

export interface UserRatingItem {
    username:string,
    elo:number,
    region:string,
    slug:string,
    position:number
    confidence:number
    player_info:ExpandedUserStats,
    player_elo_history:UserEloHistory[]
}

export interface ExpandedUserStats {
    best_wins:TournamentSet[],
    rivals:RivalInformation[]
}

export interface UserEloHistory {
    player_username:string,
    other_player_username:string,
    elo_change:number,
    platform:string,
}

export interface TournamentSet {
    winner_name:string,
    winner_score:number,
    loser_name:string,
    loser_score:number,
}

export interface RivalInformation {
    rival_name:string,
    rival_wins:number,
    rival_losses:number,
    // MAX 3 
    recent_sets:TournamentSet[]
}

export const rating_list:Array<UserRatingItem> = [
    {
        username: "test",
        elo: 9999,
        region: "NARNIA",
        slug: "0x000",
        position: 1,
        confidence: 100,
        player_info: {
            best_wins: [],
            rivals: []
        },
        player_elo_history: [
            {
            player_username: "test",
            other_player_username: "SCENAR10",
            elo_change: -24,
            platform: "startgg"
            }
        ]
    }

]