
export const DATE_CREATED = "2026/11/30"

export interface UserRatingItem {
    username:string,
    elo:number,
    region:string,
    slug:string,
    position:number
    confidence:number
    player_info:ExpandedUserStats
}

export interface ExpandedUserStats {
    best_wins:TournamentSet[],
    rivals:RivalInformation[]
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
            username: "Cykes_02",
            elo: 2258.7882260621523,
            region: "NA",
            slug: "user/1aaf3e94",
            confidence: 20,
            position: 1,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Cykes_02",
            winner_score:3,
            loser_name:"Sonikun",
            loser_score:2
        },

        
        {
            winner_name:"Cykes_02",
            winner_score:3,
            loser_name:"TomoA",
            loser_score:1
        },

        
        {
            winner_name:"Cykes_02",
            winner_score:3,
            loser_name:"Monkey :)",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Sonikun",
            rival_wins: 10,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Cykes_02",
                            winner_score:3,
                            loser_name:"Sonikun",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Cykes_02",
                            winner_score:3,
                            loser_name:"Sonikun",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Cykes_02",
                            winner_score:3,
                            loser_name:"Sonikun",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "TomoA",
            rival_wins: 5,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Cykes_02",
                            winner_score:3,
                            loser_name:"TomoA",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Cykes_02",
                            winner_score:3,
                            loser_name:"TomoA",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Cykes_02",
                            winner_score:3,
                            loser_name:"TomoA",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Monkey :)",
            rival_wins: 5,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Cykes_02",
                            winner_score:3,
                            loser_name:"Monkey :)",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Cykes_02",
                            winner_score:3,
                            loser_name:"Monkey :)",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Cykes_02",
                            winner_score:3,
                            loser_name:"Monkey :)",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "KingofNinjas789",
            elo: 1968.4574346814863,
            region: "NA",
            slug: "user/81cc3da6",
            confidence: 55,
            position: 2,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"KingofNinjas789",
            winner_score:3,
            loser_name:"Sonikun",
            loser_score:0
        },

        
        {
            winner_name:"KingofNinjas789",
            winner_score:3,
            loser_name:"TomoA",
            loser_score:0
        },

        
        {
            winner_name:"KingofNinjas789",
            winner_score:3,
            loser_name:"TomoA",
            loser_score:1
        },

        
        {
            winner_name:"KingofNinjas789",
            winner_score:3,
            loser_name:"Reilly",
            loser_score:0
        },

        
        {
            winner_name:"KingofNinjas789",
            winner_score:3,
            loser_name:"Raich",
            loser_score:0
        },

        
        {
            winner_name:"KingofNinjas789",
            winner_score:3,
            loser_name:"Monkey :)",
            loser_score:2
        },

        
        {
            winner_name:"KingofNinjas789",
            winner_score:3,
            loser_name:"LLon",
            loser_score:2
        },

        
        {
            winner_name:"KingofNinjas789",
            winner_score:3,
            loser_name:"LLon",
            loser_score:1
        },

        
        {
            winner_name:"KingofNinjas789",
            winner_score:3,
            loser_name:"Gex",
            loser_score:0
        },

        
        {
            winner_name:"KingofNinjas789",
            winner_score:3,
            loser_name:"Sprite",
            loser_score:1
        },

        
        {
            winner_name:"KingofNinjas789",
            winner_score:3,
            loser_name:"E2DEKU",
            loser_score:2
        },

        
        {
            winner_name:"KingofNinjas789",
            winner_score:3,
            loser_name:"NuclearTaco2042",
            loser_score:0
        },

        
        {
            winner_name:"KingofNinjas789",
            winner_score:3,
            loser_name:"Oguri Cap",
            loser_score:1
        },

        
        {
            winner_name:"KingofNinjas789",
            winner_score:3,
            loser_name:"Akihisa Sendo",
            loser_score:0
        },

        
        {
            winner_name:"KingofNinjas789",
            winner_score:3,
            loser_name:"BUMBACHUNGA",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "TomoA",
            rival_wins: 6,
            rival_losses:2,
            recent_sets: [
                
                        {
                            winner_name:"KingofNinjas789",
                            winner_score:3,
                            loser_name:"TomoA",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"KingofNinjas789",
                            winner_score:3,
                            loser_name:"TomoA",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"KingofNinjas789",
                            winner_score:3,
                            loser_name:"TomoA",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Sonikun",
            rival_wins: 2,
            rival_losses:3,
            recent_sets: [
                
                    {
                        loser_name:"KingofNinjas789",
                        loser_score:3,
                        winner_name:"Sonikun",
                        winner_score:1
                    },
            
                    
                    {
                        loser_name:"KingofNinjas789",
                        loser_score:3,
                        winner_name:"Sonikun",
                        winner_score:1
                    },
            
                    
                        {
                            winner_name:"KingofNinjas789",
                            winner_score:3,
                            loser_name:"Sonikun",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "BUMBACHUNGA",
            rival_wins: 3,
            rival_losses:1,
            recent_sets: [
                
                        {
                            winner_name:"KingofNinjas789",
                            winner_score:3,
                            loser_name:"BUMBACHUNGA",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"KingofNinjas789",
                            winner_score:3,
                            loser_name:"BUMBACHUNGA",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"KingofNinjas789",
                            winner_score:3,
                            loser_name:"BUMBACHUNGA",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Sonikun",
            elo: 1875.6490475338157,
            region: "NA",
            slug: "user/2d529950",
            confidence: 100,
            position: 3,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Sonikun",
            winner_score:3,
            loser_name:"KingofNinjas789",
            loser_score:1
        },

        
        {
            winner_name:"Sonikun",
            winner_score:3,
            loser_name:"KingofNinjas789",
            loser_score:1
        },

        
        {
            winner_name:"Sonikun",
            winner_score:3,
            loser_name:"LuchikaDRS",
            loser_score:2
        },

        
        {
            winner_name:"Sonikun",
            winner_score:3,
            loser_name:"LuchikaDRS",
            loser_score:2
        },

        
        {
            winner_name:"Sonikun",
            winner_score:3,
            loser_name:"LuchikaDRS",
            loser_score:0
        },

        
        {
            winner_name:"Sonikun",
            winner_score:3,
            loser_name:"Wecondo",
            loser_score:1
        },

        
        {
            winner_name:"Sonikun",
            winner_score:3,
            loser_name:"TomoA",
            loser_score:1
        },

        
        {
            winner_name:"Sonikun",
            winner_score:3,
            loser_name:"Reilly",
            loser_score:0
        },

        
        {
            winner_name:"Sonikun",
            winner_score:3,
            loser_name:"NotJerry",
            loser_score:0
        },

        
        {
            winner_name:"Sonikun",
            winner_score:3,
            loser_name:"NotJerry",
            loser_score:2
        },

        
        {
            winner_name:"Sonikun",
            winner_score:3,
            loser_name:"Yui",
            loser_score:1
        },

        
        {
            winner_name:"Sonikun",
            winner_score:3,
            loser_name:"Mastrcheap",
            loser_score:0
        },

        
        {
            winner_name:"Sonikun",
            winner_score:3,
            loser_name:"Gex",
            loser_score:2
        },

        
        {
            winner_name:"Sonikun",
            winner_score:3,
            loser_name:"Gex",
            loser_score:0
        },

        
        {
            winner_name:"Sonikun",
            winner_score:3,
            loser_name:"Gex",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "LuchikaDRS",
            rival_wins: 8,
            rival_losses:3,
            recent_sets: [
                
                        {
                            winner_name:"Sonikun",
                            winner_score:3,
                            loser_name:"LuchikaDRS",
                            loser_score:2
                        },
                
                        
                    {
                        loser_name:"Sonikun",
                        loser_score:3,
                        winner_name:"LuchikaDRS",
                        winner_score:1
                    },
            
                    
                    {
                        loser_name:"Sonikun",
                        loser_score:3,
                        winner_name:"LuchikaDRS",
                        winner_score:2
                    },
            
                    
            ]
            },

            
            {
            rival_name: "E2DEKU",
            rival_wins: 9,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Sonikun",
                            winner_score:3,
                            loser_name:"E2DEKU",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Sonikun",
                            winner_score:3,
                            loser_name:"E2DEKU",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Sonikun",
                            winner_score:3,
                            loser_name:"E2DEKU",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "LuchikaDRS",
            elo: 1875.5121662046122,
            region: "NA",
            slug: "user/d6c43847",
            confidence: 42,
            position: 4,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"LuchikaDRS",
            winner_score:3,
            loser_name:"Sonikun",
            loser_score:1
        },

        
        {
            winner_name:"LuchikaDRS",
            winner_score:3,
            loser_name:"Sonikun",
            loser_score:2
        },

        
        {
            winner_name:"LuchikaDRS",
            winner_score:3,
            loser_name:"Sonikun",
            loser_score:2
        },

        
        {
            winner_name:"LuchikaDRS",
            winner_score:3,
            loser_name:"Burnt Bread",
            loser_score:0
        },

        
        {
            winner_name:"LuchikaDRS",
            winner_score:3,
            loser_name:"Monkey :)",
            loser_score:2
        },

        
        {
            winner_name:"LuchikaDRS",
            winner_score:3,
            loser_name:"Monkey :)",
            loser_score:1
        },

        
        {
            winner_name:"LuchikaDRS",
            winner_score:3,
            loser_name:"Mastrcheap",
            loser_score:2
        },

        
        {
            winner_name:"LuchikaDRS",
            winner_score:3,
            loser_name:"The_Pixel_Traveler",
            loser_score:1
        },

        
        {
            winner_name:"LuchikaDRS",
            winner_score:3,
            loser_name:"E2DEKU",
            loser_score:1
        },

        
        {
            winner_name:"LuchikaDRS",
            winner_score:3,
            loser_name:"E2DEKU",
            loser_score:0
        },

        
        {
            winner_name:"LuchikaDRS",
            winner_score:3,
            loser_name:"FenneccyFoxMV",
            loser_score:2
        },

        
        {
            winner_name:"LuchikaDRS",
            winner_score:3,
            loser_name:"Fish Liquor",
            loser_score:1
        },

        
        {
            winner_name:"LuchikaDRS",
            winner_score:3,
            loser_name:"BUMBACHUNGA",
            loser_score:2
        },

        
        {
            winner_name:"LuchikaDRS",
            winner_score:3,
            loser_name:"Wool",
            loser_score:1
        },

        
        {
            winner_name:"LuchikaDRS",
            winner_score:3,
            loser_name:"Yanase Koi",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Sonikun",
            rival_wins: 3,
            rival_losses:8,
            recent_sets: [
                
                    {
                        loser_name:"LuchikaDRS",
                        loser_score:3,
                        winner_name:"Sonikun",
                        winner_score:2
                    },
            
                    
                        {
                            winner_name:"LuchikaDRS",
                            winner_score:3,
                            loser_name:"Sonikun",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"LuchikaDRS",
                            winner_score:3,
                            loser_name:"Sonikun",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Chopsuey",
            rival_wins: 10,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"LuchikaDRS",
                            winner_score:3,
                            loser_name:"Chopsuey",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"LuchikaDRS",
                            winner_score:3,
                            loser_name:"Chopsuey",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"LuchikaDRS",
                            winner_score:3,
                            loser_name:"Chopsuey",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Burnt Bread",
            rival_wins: 5,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"LuchikaDRS",
                            winner_score:3,
                            loser_name:"Burnt Bread",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"LuchikaDRS",
                            winner_score:3,
                            loser_name:"Burnt Bread",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"LuchikaDRS",
                            winner_score:3,
                            loser_name:"Burnt Bread",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Ryazo",
            elo: 1857.195709429636,
            region: "NA",
            slug: "user/0c038e56",
            confidence: 8,
            position: 5,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Ryazo",
            winner_score:3,
            loser_name:"Raich",
            loser_score:2
        },

        
        {
            winner_name:"Ryazo",
            winner_score:3,
            loser_name:"Raich",
            loser_score:0
        },

        
        {
            winner_name:"Ryazo",
            winner_score:3,
            loser_name:"Yui",
            loser_score:1
        },

        
        {
            winner_name:"Ryazo",
            winner_score:3,
            loser_name:"Laspanditas",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Raich",
            rival_wins: 4,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Ryazo",
                            winner_score:3,
                            loser_name:"Raich",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Ryazo",
                            winner_score:3,
                            loser_name:"Raich",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Ryazo",
                            winner_score:3,
                            loser_name:"Raich",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Yui",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Ryazo",
                            winner_score:3,
                            loser_name:"Yui",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Ryazo",
                            winner_score:3,
                            loser_name:"Yui",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Laspanditas",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Ryazo",
                            winner_score:3,
                            loser_name:"Laspanditas",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Ryazo",
                            winner_score:3,
                            loser_name:"Laspanditas",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Burnt Bread",
            elo: 1848.7012784000055,
            region: "UNK",
            slug: "user/c8f8515c",
            confidence: 29,
            position: 6,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Burnt Bread",
            winner_score:3,
            loser_name:"TomoA",
            loser_score:1
        },

        
        {
            winner_name:"Burnt Bread",
            winner_score:3,
            loser_name:"TomoA",
            loser_score:0
        },

        
        {
            winner_name:"Burnt Bread",
            winner_score:3,
            loser_name:"TomoA",
            loser_score:1
        },

        
        {
            winner_name:"Burnt Bread",
            winner_score:3,
            loser_name:"Sprite",
            loser_score:2
        },

        
        {
            winner_name:"Burnt Bread",
            winner_score:3,
            loser_name:"Serene Smile",
            loser_score:0
        },

        
        {
            winner_name:"Burnt Bread",
            winner_score:3,
            loser_name:"Oguri Cap",
            loser_score:0
        },

        
        {
            winner_name:"Burnt Bread",
            winner_score:3,
            loser_name:"LitAtNightShow",
            loser_score:2
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "TomoA",
            rival_wins: 7,
            rival_losses:1,
            recent_sets: [
                
                        {
                            winner_name:"Burnt Bread",
                            winner_score:3,
                            loser_name:"TomoA",
                            loser_score:1
                        },
                
                        
                    {
                        loser_name:"Burnt Bread",
                        loser_score:3,
                        winner_name:"TomoA",
                        winner_score:0
                    },
            
                    
                        {
                            winner_name:"Burnt Bread",
                            winner_score:3,
                            loser_name:"TomoA",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Serene Smile",
            rival_wins: 5,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Burnt Bread",
                            winner_score:3,
                            loser_name:"Serene Smile",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Burnt Bread",
                            winner_score:3,
                            loser_name:"Serene Smile",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Burnt Bread",
                            winner_score:3,
                            loser_name:"Serene Smile",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "LA CAMA",
            elo: 1842.9672895340404,
            region: "UNK",
            slug: "user/a23f4764",
            confidence: 12,
            position: 7,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"LA CAMA",
            winner_score:3,
            loser_name:"BingDiaoQWQ",
            loser_score:1
        },

        
        {
            winner_name:"LA CAMA",
            winner_score:3,
            loser_name:"BingDiaoQWQ",
            loser_score:0
        },

        
        {
            winner_name:"LA CAMA",
            winner_score:3,
            loser_name:"BingDiaoQWQ",
            loser_score:1
        },

        
        {
            winner_name:"LA CAMA",
            winner_score:3,
            loser_name:"Cram",
            loser_score:0
        },

        
        {
            winner_name:"LA CAMA",
            winner_score:3,
            loser_name:"Cram",
            loser_score:0
        },

        
        {
            winner_name:"LA CAMA",
            winner_score:3,
            loser_name:"ColdMill",
            loser_score:1
        },

        
        {
            winner_name:"LA CAMA",
            winner_score:3,
            loser_name:"SleepyheadDX",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "BingDiaoQWQ",
            rival_wins: 6,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"LA CAMA",
                            winner_score:3,
                            loser_name:"BingDiaoQWQ",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"LA CAMA",
                            winner_score:3,
                            loser_name:"BingDiaoQWQ",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"LA CAMA",
                            winner_score:3,
                            loser_name:"BingDiaoQWQ",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Cram",
            rival_wins: 3,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"LA CAMA",
                            winner_score:3,
                            loser_name:"Cram",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"LA CAMA",
                            winner_score:3,
                            loser_name:"Cram",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"LA CAMA",
                            winner_score:3,
                            loser_name:"Cram",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "SleepyheadDX",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"LA CAMA",
                            winner_score:3,
                            loser_name:"SleepyheadDX",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"LA CAMA",
                            winner_score:3,
                            loser_name:"SleepyheadDX",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Mr.Pengu",
            elo: 1791.4733569024636,
            region: "NA",
            slug: "user/20910131",
            confidence: 14,
            position: 8,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Mr.Pengu",
            winner_score:3,
            loser_name:"Night",
            loser_score:1
        },

        
        {
            winner_name:"Mr.Pengu",
            winner_score:3,
            loser_name:"BrazenWhiteRose",
            loser_score:0
        },

        
        {
            winner_name:"Mr.Pengu",
            winner_score:3,
            loser_name:"Dr.Ragnarok",
            loser_score:0
        },

        
        {
            winner_name:"Mr.Pengu",
            winner_score:3,
            loser_name:"Exil",
            loser_score:0
        },

        
        {
            winner_name:"Mr.Pengu",
            winner_score:3,
            loser_name:"Lavender",
            loser_score:1
        },

        
        {
            winner_name:"Mr.Pengu",
            winner_score:3,
            loser_name:"Dave (UNPOSSIBLE)",
            loser_score:1
        },

        
        {
            winner_name:"Mr.Pengu",
            winner_score:3,
            loser_name:"Forgoten",
            loser_score:0
        },

        
        {
            winner_name:"Mr.Pengu",
            winner_score:3,
            loser_name:"Arvald",
            loser_score:1
        },

        
        {
            winner_name:"Mr.Pengu",
            winner_score:3,
            loser_name:"Tron_ultimate_XX",
            loser_score:0
        },

        
        {
            winner_name:"Mr.Pengu",
            winner_score:3,
            loser_name:"Garumb",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Night",
            rival_wins: 1,
            rival_losses:2,
            recent_sets: [
                
                    {
                        loser_name:"Mr.Pengu",
                        loser_score:3,
                        winner_name:"Night",
                        winner_score:2
                    },
            
                    
                    {
                        loser_name:"Mr.Pengu",
                        loser_score:3,
                        winner_name:"Night",
                        winner_score:0
                    },
            
                    
                        {
                            winner_name:"Mr.Pengu",
                            winner_score:3,
                            loser_name:"Night",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Exil",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Mr.Pengu",
                            winner_score:3,
                            loser_name:"Exil",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Mr.Pengu",
                            winner_score:3,
                            loser_name:"Exil",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Dr.Ragnarok",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Mr.Pengu",
                            winner_score:3,
                            loser_name:"Dr.Ragnarok",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Mr.Pengu",
                            winner_score:3,
                            loser_name:"Dr.Ragnarok",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Wecondo",
            elo: 1773.9971209014814,
            region: "NA",
            slug: "user/aae69048",
            confidence: 6,
            position: 9,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Wecondo",
            winner_score:3,
            loser_name:"Sonikun",
            loser_score:1
        },

        
        {
            winner_name:"Wecondo",
            winner_score:3,
            loser_name:"Sonikun",
            loser_score:0
        },

        
        {
            winner_name:"Wecondo",
            winner_score:3,
            loser_name:"Mldorli",
            loser_score:2
        },

        
        {
            winner_name:"Wecondo",
            winner_score:3,
            loser_name:"CoolmasterJG",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Sonikun",
            rival_wins: 2,
            rival_losses:1,
            recent_sets: [
                
                        {
                            winner_name:"Wecondo",
                            winner_score:3,
                            loser_name:"Sonikun",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Wecondo",
                            winner_score:3,
                            loser_name:"Sonikun",
                            loser_score:0
                        },
                
                        
                    {
                        loser_name:"Wecondo",
                        loser_score:3,
                        winner_name:"Sonikun",
                        winner_score:1
                    },
            
                    
            ]
            },

            
            {
            rival_name: "Mldorli",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Wecondo",
                            winner_score:3,
                            loser_name:"Mldorli",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Wecondo",
                            winner_score:3,
                            loser_name:"Mldorli",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "CoolmasterJG",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Wecondo",
                            winner_score:3,
                            loser_name:"CoolmasterJG",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Arty Blazy",
            elo: 1755.2779084086494,
            region: "OCE",
            slug: "user/f6d43efb",
            confidence: 4,
            position: 10,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Arty Blazy",
            winner_score:3,
            loser_name:"rat",
            loser_score:1
        },

        
        {
            winner_name:"Arty Blazy",
            winner_score:3,
            loser_name:"rat",
            loser_score:0
        },

        
        {
            winner_name:"Arty Blazy",
            winner_score:3,
            loser_name:"Ranga",
            loser_score:0
        },

        
        {
            winner_name:"Arty Blazy",
            winner_score:3,
            loser_name:"Teal",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "rat",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Arty Blazy",
                            winner_score:3,
                            loser_name:"rat",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Arty Blazy",
                            winner_score:3,
                            loser_name:"rat",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Ranga",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Arty Blazy",
                            winner_score:3,
                            loser_name:"Ranga",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Teal",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Arty Blazy",
                            winner_score:3,
                            loser_name:"Teal",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "TomoA",
            elo: 1735.0603146880921,
            region: "NA",
            slug: "user/416ca15a",
            confidence: 39,
            position: 11,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"TomoA",
            winner_score:3,
            loser_name:"KingofNinjas789",
            loser_score:2
        },

        
        {
            winner_name:"TomoA",
            winner_score:3,
            loser_name:"Burnt Bread",
            loser_score:0
        },

        
        {
            winner_name:"TomoA",
            winner_score:3,
            loser_name:"Raich",
            loser_score:0
        },

        
        {
            winner_name:"TomoA",
            winner_score:3,
            loser_name:"Raich",
            loser_score:1
        },

        
        {
            winner_name:"TomoA",
            winner_score:3,
            loser_name:"Night",
            loser_score:0
        },

        
        {
            winner_name:"TomoA",
            winner_score:3,
            loser_name:"Intimidaving",
            loser_score:0
        },

        
        {
            winner_name:"TomoA",
            winner_score:3,
            loser_name:"Sprite",
            loser_score:2
        },

        
        {
            winner_name:"TomoA",
            winner_score:3,
            loser_name:"Sprite",
            loser_score:1
        },

        
        {
            winner_name:"TomoA",
            winner_score:3,
            loser_name:"thechriss2004s",
            loser_score:0
        },

        
        {
            winner_name:"TomoA",
            winner_score:3,
            loser_name:"Oguri Cap",
            loser_score:0
        },

        
        {
            winner_name:"TomoA",
            winner_score:3,
            loser_name:"BUMBACHUNGA",
            loser_score:2
        },

        
        {
            winner_name:"TomoA",
            winner_score:3,
            loser_name:"Yanase Koi",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "KingofNinjas789",
            rival_wins: 2,
            rival_losses:6,
            recent_sets: [
                
                    {
                        loser_name:"TomoA",
                        loser_score:3,
                        winner_name:"KingofNinjas789",
                        winner_score:0
                    },
            
                    
                    {
                        loser_name:"TomoA",
                        loser_score:3,
                        winner_name:"KingofNinjas789",
                        winner_score:0
                    },
            
                    
                    {
                        loser_name:"TomoA",
                        loser_score:3,
                        winner_name:"KingofNinjas789",
                        winner_score:1
                    },
            
                    
            ]
            },

            
            {
            rival_name: "Burnt Bread",
            rival_wins: 1,
            rival_losses:7,
            recent_sets: [
                
                    {
                        loser_name:"TomoA",
                        loser_score:3,
                        winner_name:"Burnt Bread",
                        winner_score:1
                    },
            
                    
                        {
                            winner_name:"TomoA",
                            winner_score:3,
                            loser_name:"Burnt Bread",
                            loser_score:0
                        },
                
                        
                    {
                        loser_name:"TomoA",
                        loser_score:3,
                        winner_name:"Burnt Bread",
                        winner_score:0
                    },
            
                    
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Reilly",
            elo: 1720.863565782683,
            region: "NA",
            slug: "user/6c5e9735",
            confidence: 30,
            position: 12,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Reilly",
            winner_score:3,
            loser_name:"Monkey :)",
            loser_score:1
        },

        
        {
            winner_name:"Reilly",
            winner_score:3,
            loser_name:"NepGear",
            loser_score:1
        },

        
        {
            winner_name:"Reilly",
            winner_score:3,
            loser_name:"Mcintosh2002",
            loser_score:2
        },

        
        {
            winner_name:"Reilly",
            winner_score:3,
            loser_name:"BUMBACHUNGA",
            loser_score:2
        },

        
        {
            winner_name:"Reilly",
            winner_score:3,
            loser_name:"Goji",
            loser_score:0
        },

        
        {
            winner_name:"Reilly",
            winner_score:3,
            loser_name:"coolcalmsam",
            loser_score:0
        },

        
        {
            winner_name:"Reilly",
            winner_score:3,
            loser_name:"Luff",
            loser_score:0
        },

        
        {
            winner_name:"Reilly",
            winner_score:3,
            loser_name:"Link Pendrago",
            loser_score:2
        },

        
        {
            winner_name:"Reilly",
            winner_score:3,
            loser_name:"Rodimus Prime",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "NepGear",
            rival_wins: 5,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Reilly",
                            winner_score:3,
                            loser_name:"NepGear",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Reilly",
                            winner_score:3,
                            loser_name:"NepGear",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Reilly",
                            winner_score:3,
                            loser_name:"NepGear",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "coolcalmsam",
            rival_wins: 5,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Reilly",
                            winner_score:3,
                            loser_name:"coolcalmsam",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Reilly",
                            winner_score:3,
                            loser_name:"coolcalmsam",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Reilly",
                            winner_score:3,
                            loser_name:"coolcalmsam",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Raich",
            elo: 1693.6003899221519,
            region: "NA",
            slug: "user/792c29de",
            confidence: 53,
            position: 13,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Raich",
            winner_score:3,
            loser_name:"Reilly",
            loser_score:0
        },

        
        {
            winner_name:"Raich",
            winner_score:3,
            loser_name:"Monkey :)",
            loser_score:2
        },

        
        {
            winner_name:"Raich",
            winner_score:3,
            loser_name:"FourSwordKirby",
            loser_score:2
        },

        
        {
            winner_name:"Raich",
            winner_score:3,
            loser_name:"DaBelowZero",
            loser_score:1
        },

        
        {
            winner_name:"Raich",
            winner_score:3,
            loser_name:"Woe90",
            loser_score:0
        },

        
        {
            winner_name:"Raich",
            winner_score:3,
            loser_name:"RNGG",
            loser_score:0
        },

        
        {
            winner_name:"Raich",
            winner_score:3,
            loser_name:"JuneBug",
            loser_score:0
        },

        
        {
            winner_name:"Raich",
            winner_score:3,
            loser_name:"MegMari_OTP",
            loser_score:1
        },

        
        {
            winner_name:"Raich",
            winner_score:3,
            loser_name:"Laspanditas",
            loser_score:0
        },

        
        {
            winner_name:"Raich",
            winner_score:3,
            loser_name:"FenneccyFoxMV",
            loser_score:1
        },

        
        {
            winner_name:"Raich",
            winner_score:3,
            loser_name:"NuclearTaco2042",
            loser_score:0
        },

        
        {
            winner_name:"Raich",
            winner_score:3,
            loser_name:"Ronan Healy",
            loser_score:0
        },

        
        {
            winner_name:"Raich",
            winner_score:3,
            loser_name:"Edgelord44",
            loser_score:2
        },

        
        {
            winner_name:"Raich",
            winner_score:3,
            loser_name:"Weeb-King",
            loser_score:0
        },

        
        {
            winner_name:"Raich",
            winner_score:3,
            loser_name:"CrimShade",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "FourSwordKirby",
            rival_wins: 2,
            rival_losses:2,
            recent_sets: [
                
                    {
                        loser_name:"Raich",
                        loser_score:3,
                        winner_name:"FourSwordKirby",
                        winner_score:0
                    },
            
                    
                        {
                            winner_name:"Raich",
                            winner_score:3,
                            loser_name:"FourSwordKirby",
                            loser_score:2
                        },
                
                        
                    {
                        loser_name:"Raich",
                        loser_score:3,
                        winner_name:"FourSwordKirby",
                        winner_score:0
                    },
            
                    
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Monkey :)",
            elo: 1679.5363658912577,
            region: "NA",
            slug: "user/40a2c783",
            confidence: 35,
            position: 14,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Monkey :)",
            winner_score:3,
            loser_name:"Night",
            loser_score:0
        },

        
        {
            winner_name:"Monkey :)",
            winner_score:3,
            loser_name:"thechriss2004s",
            loser_score:0
        },

        
        {
            winner_name:"Monkey :)",
            winner_score:3,
            loser_name:"thechriss2004s",
            loser_score:0
        },

        
        {
            winner_name:"Monkey :)",
            winner_score:3,
            loser_name:"MrEater",
            loser_score:0
        },

        
        {
            winner_name:"Monkey :)",
            winner_score:3,
            loser_name:"MrEater",
            loser_score:1
        },

        
        {
            winner_name:"Monkey :)",
            winner_score:3,
            loser_name:"Yellow_SB2",
            loser_score:2
        },

        
        {
            winner_name:"Monkey :)",
            winner_score:3,
            loser_name:"YOGAMEWIZARD",
            loser_score:1
        },

        
        {
            winner_name:"Monkey :)",
            winner_score:3,
            loser_name:"EX Falchion",
            loser_score:0
        },

        
        {
            winner_name:"Monkey :)",
            winner_score:3,
            loser_name:"Wool",
            loser_score:0
        },

        
        {
            winner_name:"Monkey :)",
            winner_score:3,
            loser_name:"Pikmin",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Yellow_SB2",
            rival_wins: 5,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Monkey :)",
                            winner_score:3,
                            loser_name:"Yellow_SB2",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Monkey :)",
                            winner_score:3,
                            loser_name:"Yellow_SB2",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Monkey :)",
                            winner_score:3,
                            loser_name:"Yellow_SB2",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "thechriss2004s",
            rival_wins: 4,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Monkey :)",
                            winner_score:3,
                            loser_name:"thechriss2004s",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Monkey :)",
                            winner_score:3,
                            loser_name:"thechriss2004s",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Monkey :)",
                            winner_score:3,
                            loser_name:"thechriss2004s",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Pokke",
            elo: 1671.829289604719,
            region: "NA",
            slug: "user/a15d56a9",
            confidence: 5,
            position: 15,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Pokke",
            winner_score:3,
            loser_name:"Kitasan Black",
            loser_score:0
        },

        
        {
            winner_name:"Pokke",
            winner_score:3,
            loser_name:"Ceasar little",
            loser_score:1
        },

        
        {
            winner_name:"Pokke",
            winner_score:3,
            loser_name:"Yat0ro",
            loser_score:1
        },

        
        {
            winner_name:"Pokke",
            winner_score:3,
            loser_name:"E30",
            loser_score:1
        },

        
        {
            winner_name:"Pokke",
            winner_score:3,
            loser_name:"Lavender",
            loser_score:2
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Kitasan Black",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Pokke",
                            winner_score:3,
                            loser_name:"Kitasan Black",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Lavender",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Pokke",
                            winner_score:3,
                            loser_name:"Lavender",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Ceasar little",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Pokke",
                            winner_score:3,
                            loser_name:"Ceasar little",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "NotJerry",
            elo: 1671.810313183679,
            region: "NA",
            slug: "user/af39b11a",
            confidence: 5,
            position: 16,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"NotJerry",
            winner_score:3,
            loser_name:"Sonikun",
            loser_score:0
        },

        
        {
            winner_name:"NotJerry",
            winner_score:3,
            loser_name:"E2DEKU",
            loser_score:2
        },

        
        {
            winner_name:"NotJerry",
            winner_score:3,
            loser_name:"YUKARIMETA",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Sonikun",
            rival_wins: 1,
            rival_losses:2,
            recent_sets: [
                
                    {
                        loser_name:"NotJerry",
                        loser_score:3,
                        winner_name:"Sonikun",
                        winner_score:0
                    },
            
                    
                    {
                        loser_name:"NotJerry",
                        loser_score:3,
                        winner_name:"Sonikun",
                        winner_score:2
                    },
            
                    
                        {
                            winner_name:"NotJerry",
                            winner_score:3,
                            loser_name:"Sonikun",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "E2DEKU",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"NotJerry",
                            winner_score:3,
                            loser_name:"E2DEKU",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "YUKARIMETA",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"NotJerry",
                            winner_score:3,
                            loser_name:"YUKARIMETA",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Charamie",
            elo: 1663.6969035218376,
            region: "ASIA",
            slug: "user/0a0375e6",
            confidence: 4,
            position: 17,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Charamie",
            winner_score:3,
            loser_name:"Hakari882",
            loser_score:0
        },

        
        {
            winner_name:"Charamie",
            winner_score:3,
            loser_name:"Valcan",
            loser_score:2
        },

        
        {
            winner_name:"Charamie",
            winner_score:3,
            loser_name:"canqkate",
            loser_score:1
        },

        
        {
            winner_name:"Charamie",
            winner_score:3,
            loser_name:"Monomin",
            loser_score:2
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Valcan",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Charamie",
                            winner_score:3,
                            loser_name:"Valcan",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Hakari882",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Charamie",
                            winner_score:3,
                            loser_name:"Hakari882",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "canqkate",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Charamie",
                            winner_score:3,
                            loser_name:"canqkate",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Chosen Undead",
            elo: 1649.9254721895768,
            region: "NA",
            slug: "user/88f2eca3",
            confidence: 5,
            position: 18,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Chosen Undead",
            winner_score:3,
            loser_name:"jadestar63",
            loser_score:1
        },

        
        {
            winner_name:"Chosen Undead",
            winner_score:3,
            loser_name:"Fish Liquor",
            loser_score:2
        },

        
        {
            winner_name:"Chosen Undead",
            winner_score:3,
            loser_name:"Jay314",
            loser_score:1
        },

        
        {
            winner_name:"Chosen Undead",
            winner_score:3,
            loser_name:"Lucy the Lamia",
            loser_score:0
        },

        
        {
            winner_name:"Chosen Undead",
            winner_score:3,
            loser_name:"Zarlet",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Fish Liquor",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Chosen Undead",
                            winner_score:3,
                            loser_name:"Fish Liquor",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "jadestar63",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Chosen Undead",
                            winner_score:3,
                            loser_name:"jadestar63",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Jay314",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Chosen Undead",
                            winner_score:3,
                            loser_name:"Jay314",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Deighta",
            elo: 1645.3584627510488,
            region: "NA",
            slug: "user/3b5ed3ac",
            confidence: 9,
            position: 19,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Deighta",
            winner_score:3,
            loser_name:"Zhen",
            loser_score:2
        },

        
        {
            winner_name:"Deighta",
            winner_score:3,
            loser_name:"Zhen",
            loser_score:2
        },

        
        {
            winner_name:"Deighta",
            winner_score:3,
            loser_name:"Zhen",
            loser_score:1
        },

        
        {
            winner_name:"Deighta",
            winner_score:3,
            loser_name:"JR121",
            loser_score:0
        },

        
        {
            winner_name:"Deighta",
            winner_score:3,
            loser_name:"Stars",
            loser_score:0
        },

        
        {
            winner_name:"Deighta",
            winner_score:3,
            loser_name:"Moose",
            loser_score:2
        },

        
        {
            winner_name:"Deighta",
            winner_score:3,
            loser_name:"Moose",
            loser_score:0
        },

        
        {
            winner_name:"Deighta",
            winner_score:3,
            loser_name:"SilverTabby",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Zhen",
            rival_wins: 3,
            rival_losses:1,
            recent_sets: [
                
                        {
                            winner_name:"Deighta",
                            winner_score:3,
                            loser_name:"Zhen",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Deighta",
                            winner_score:3,
                            loser_name:"Zhen",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Deighta",
                            winner_score:3,
                            loser_name:"Zhen",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Moose",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Deighta",
                            winner_score:3,
                            loser_name:"Moose",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Deighta",
                            winner_score:3,
                            loser_name:"Moose",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "JR121",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Deighta",
                            winner_score:3,
                            loser_name:"JR121",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Yui",
            elo: 1643.2291889288329,
            region: "NA",
            slug: "user/d52d4bc0",
            confidence: 24,
            position: 20,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Yui",
            winner_score:3,
            loser_name:"Raich",
            loser_score:2
        },

        
        {
            winner_name:"Yui",
            winner_score:3,
            loser_name:"Guapo",
            loser_score:0
        },

        
        {
            winner_name:"Yui",
            winner_score:3,
            loser_name:"Guapo",
            loser_score:1
        },

        
        {
            winner_name:"Yui",
            winner_score:3,
            loser_name:"Ronan Healy",
            loser_score:1
        },

        
        {
            winner_name:"Yui",
            winner_score:3,
            loser_name:"Big_Tilt",
            loser_score:2
        },

        
        {
            winner_name:"Yui",
            winner_score:3,
            loser_name:"Mahihkan Sky",
            loser_score:2
        },

        
        {
            winner_name:"Yui",
            winner_score:3,
            loser_name:"Scrappy Sensei",
            loser_score:0
        },

        
        {
            winner_name:"Yui",
            winner_score:3,
            loser_name:"Link Pendrago",
            loser_score:2
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Mahihkan Sky",
            rival_wins: 5,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Yui",
                            winner_score:3,
                            loser_name:"Mahihkan Sky",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Yui",
                            winner_score:3,
                            loser_name:"Mahihkan Sky",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Yui",
                            winner_score:3,
                            loser_name:"Mahihkan Sky",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Ronan Healy",
            rival_wins: 2,
            rival_losses:2,
            recent_sets: [
                
                    {
                        loser_name:"Yui",
                        loser_score:3,
                        winner_name:"Ronan Healy",
                        winner_score:1
                    },
            
                    
                        {
                            winner_name:"Yui",
                            winner_score:3,
                            loser_name:"Ronan Healy",
                            loser_score:1
                        },
                
                        
                    {
                        loser_name:"Yui",
                        loser_score:3,
                        winner_name:"Ronan Healy",
                        winner_score:1
                    },
            
                    
            ]
            },

            
                ]
            }
        },

    
        {
            username: "LLon",
            elo: 1641.4591752466329,
            region: "KOR",
            slug: "user/27295b2c",
            confidence: 10,
            position: 21,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"LLon",
            winner_score:3,
            loser_name:"Raich",
            loser_score:0
        },

        
        {
            winner_name:"LLon",
            winner_score:3,
            loser_name:"DaBelowZero",
            loser_score:1
        },

        
        {
            winner_name:"LLon",
            winner_score:3,
            loser_name:"Edgelord44",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Raich",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"LLon",
                            winner_score:3,
                            loser_name:"Raich",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"LLon",
                            winner_score:3,
                            loser_name:"Raich",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "DaBelowZero",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"LLon",
                            winner_score:3,
                            loser_name:"DaBelowZero",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"LLon",
                            winner_score:3,
                            loser_name:"DaBelowZero",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Hachi",
            elo: 1630.0641086677947,
            region: "NA",
            slug: "user/6ab1f2a8",
            confidence: 9,
            position: 22,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Hachi",
            winner_score:3,
            loser_name:"hashimo",
            loser_score:1
        },

        
        {
            winner_name:"Hachi",
            winner_score:3,
            loser_name:"hashimo",
            loser_score:2
        },

        
        {
            winner_name:"Hachi",
            winner_score:3,
            loser_name:"Chopsuey",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "hashimo",
            rival_wins: 4,
            rival_losses:2,
            recent_sets: [
                
                        {
                            winner_name:"Hachi",
                            winner_score:3,
                            loser_name:"hashimo",
                            loser_score:1
                        },
                
                        
                    {
                        loser_name:"Hachi",
                        loser_score:3,
                        winner_name:"hashimo",
                        winner_score:2
                    },
            
                    
                        {
                            winner_name:"Hachi",
                            winner_score:3,
                            loser_name:"hashimo",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Chopsuey",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Hachi",
                            winner_score:3,
                            loser_name:"Chopsuey",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Hachi",
                            winner_score:3,
                            loser_name:"Chopsuey",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "hashimo",
            elo: 1624.517782346767,
            region: "JPN",
            slug: "user/7f3c55f1",
            confidence: 14,
            position: 23,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"hashimo",
            winner_score:3,
            loser_name:"Raich",
            loser_score:1
        },

        
        {
            winner_name:"hashimo",
            winner_score:3,
            loser_name:"Hachi",
            loser_score:2
        },

        
        {
            winner_name:"hashimo",
            winner_score:3,
            loser_name:"FourSwordKirby",
            loser_score:0
        },

        
        {
            winner_name:"hashimo",
            winner_score:3,
            loser_name:"FenneccyFoxMV",
            loser_score:1
        },

        
        {
            winner_name:"hashimo",
            winner_score:3,
            loser_name:"MetalBlurS",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Hachi",
            rival_wins: 2,
            rival_losses:4,
            recent_sets: [
                
                    {
                        loser_name:"hashimo",
                        loser_score:3,
                        winner_name:"Hachi",
                        winner_score:1
                    },
            
                    
                        {
                            winner_name:"hashimo",
                            winner_score:3,
                            loser_name:"Hachi",
                            loser_score:2
                        },
                
                        
                    {
                        loser_name:"hashimo",
                        loser_score:3,
                        winner_name:"Hachi",
                        winner_score:2
                    },
            
                    
            ]
            },

            
            {
            rival_name: "FourSwordKirby",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"hashimo",
                            winner_score:3,
                            loser_name:"FourSwordKirby",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"hashimo",
                            winner_score:3,
                            loser_name:"FourSwordKirby",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Raich",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"hashimo",
                            winner_score:3,
                            loser_name:"Raich",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"hashimo",
                            winner_score:3,
                            loser_name:"Raich",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "rat",
            elo: 1607.3669773685078,
            region: "OCE",
            slug: "user/73e8d816",
            confidence: 9,
            position: 24,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"rat",
            winner_score:3,
            loser_name:"L'Winner",
            loser_score:2
        },

        
        {
            winner_name:"rat",
            winner_score:3,
            loser_name:"Raoden",
            loser_score:0
        },

        
        {
            winner_name:"rat",
            winner_score:3,
            loser_name:"Raoden",
            loser_score:2
        },

        
        {
            winner_name:"rat",
            winner_score:3,
            loser_name:"dog",
            loser_score:1
        },

        
        {
            winner_name:"rat",
            winner_score:3,
            loser_name:"Ranga",
            loser_score:0
        },

        
        {
            winner_name:"rat",
            winner_score:3,
            loser_name:"Eccentric_Thistle",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Raoden",
            rival_wins: 3,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"rat",
                            winner_score:3,
                            loser_name:"Raoden",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"rat",
                            winner_score:3,
                            loser_name:"Raoden",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"rat",
                            winner_score:3,
                            loser_name:"Raoden",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "L'Winner",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"rat",
                            winner_score:3,
                            loser_name:"L'Winner",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "FourSwordKirby",
            elo: 1606.2761708874264,
            region: "NA",
            slug: "user/df0d8159",
            confidence: 16,
            position: 25,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"FourSwordKirby",
            winner_score:3,
            loser_name:"Raich",
            loser_score:0
        },

        
        {
            winner_name:"FourSwordKirby",
            winner_score:3,
            loser_name:"bweans",
            loser_score:1
        },

        
        {
            winner_name:"FourSwordKirby",
            winner_score:3,
            loser_name:"bweans",
            loser_score:0
        },

        
        {
            winner_name:"FourSwordKirby",
            winner_score:3,
            loser_name:"Speeze",
            loser_score:1
        },

        
        {
            winner_name:"FourSwordKirby",
            winner_score:3,
            loser_name:"Lant",
            loser_score:1
        },

        
        {
            winner_name:"FourSwordKirby",
            winner_score:3,
            loser_name:"Chopsuey",
            loser_score:2
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Raich",
            rival_wins: 2,
            rival_losses:2,
            recent_sets: [
                
                        {
                            winner_name:"FourSwordKirby",
                            winner_score:3,
                            loser_name:"Raich",
                            loser_score:0
                        },
                
                        
                    {
                        loser_name:"FourSwordKirby",
                        loser_score:3,
                        winner_name:"Raich",
                        winner_score:2
                    },
            
                    
                        {
                            winner_name:"FourSwordKirby",
                            winner_score:3,
                            loser_name:"Raich",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "bweans",
            rival_wins: 4,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"FourSwordKirby",
                            winner_score:3,
                            loser_name:"bweans",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"FourSwordKirby",
                            winner_score:3,
                            loser_name:"bweans",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"FourSwordKirby",
                            winner_score:3,
                            loser_name:"bweans",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Fujyno",
            elo: 1606.0528754382146,
            region: "EU",
            slug: "user/ff2f0dc4",
            confidence: 4,
            position: 26,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Fujyno",
            winner_score:3,
            loser_name:"Karlaaaa",
            loser_score:0
        },

        
        {
            winner_name:"Fujyno",
            winner_score:3,
            loser_name:"AAAA",
            loser_score:2
        },

        
        {
            winner_name:"Fujyno",
            winner_score:3,
            loser_name:"Into the wormhole,",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Karlaaaa",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Fujyno",
                            winner_score:3,
                            loser_name:"Karlaaaa",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Fujyno",
                            winner_score:3,
                            loser_name:"Karlaaaa",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "AAAA",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Fujyno",
                            winner_score:3,
                            loser_name:"AAAA",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Into the wormhole,",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Fujyno",
                            winner_score:3,
                            loser_name:"Into the wormhole,",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "BXR",
            elo: 1602.3789284451846,
            region: "NA",
            slug: "user/5106f940",
            confidence: 16,
            position: 27,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"BXR",
            winner_score:3,
            loser_name:"jadestar63",
            loser_score:2
        },

        
        {
            winner_name:"BXR",
            winner_score:3,
            loser_name:"Mcintosh2002",
            loser_score:0
        },

        
        {
            winner_name:"BXR",
            winner_score:3,
            loser_name:"Shadowpelt",
            loser_score:0
        },

        
        {
            winner_name:"BXR",
            winner_score:3,
            loser_name:"SpicyChedderJack",
            loser_score:0
        },

        
        {
            winner_name:"BXR",
            winner_score:10,
            loser_name:"SpicyChedderJack",
            loser_score:3
        },

        
        {
            winner_name:"BXR",
            winner_score:3,
            loser_name:"SpicyChedderJack",
            loser_score:0
        },

        
        {
            winner_name:"BXR",
            winner_score:3,
            loser_name:"BeanutButterBud",
            loser_score:0
        },

        
        {
            winner_name:"BXR",
            winner_score:3,
            loser_name:"BeanutButterBud",
            loser_score:0
        },

        
        {
            winner_name:"BXR",
            winner_score:3,
            loser_name:"Forgoten",
            loser_score:0
        },

        
        {
            winner_name:"BXR",
            winner_score:3,
            loser_name:"Forgoten",
            loser_score:0
        },

        
        {
            winner_name:"BXR",
            winner_score:3,
            loser_name:"Sonickick",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "SpicyChedderJack",
            rival_wins: 3,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"BXR",
                            winner_score:3,
                            loser_name:"SpicyChedderJack",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"BXR",
                            winner_score:10,
                            loser_name:"SpicyChedderJack",
                            loser_score:3
                        },
                
                        
                        {
                            winner_name:"BXR",
                            winner_score:3,
                            loser_name:"SpicyChedderJack",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Shadowpelt",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"BXR",
                            winner_score:3,
                            loser_name:"Shadowpelt",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"BXR",
                            winner_score:3,
                            loser_name:"Shadowpelt",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "BeanutButterBud",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"BXR",
                            winner_score:3,
                            loser_name:"BeanutButterBud",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"BXR",
                            winner_score:3,
                            loser_name:"BeanutButterBud",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Panther",
            elo: 1598.4314121730897,
            region: "NA",
            slug: "user/b5d54e8c",
            confidence: 4,
            position: 28,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Panther",
            winner_score:3,
            loser_name:"Lukiro",
            loser_score:0
        },

        
        {
            winner_name:"Panther",
            winner_score:3,
            loser_name:"PMXHOMIE",
            loser_score:1
        },

        
        {
            winner_name:"Panther",
            winner_score:3,
            loser_name:"Muerto",
            loser_score:1
        },

        
        {
            winner_name:"Panther",
            winner_score:3,
            loser_name:"Johnny Tatsumi",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Muerto",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Panther",
                            winner_score:3,
                            loser_name:"Muerto",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "PMXHOMIE",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Panther",
                            winner_score:3,
                            loser_name:"PMXHOMIE",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Lukiro",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Panther",
                            winner_score:3,
                            loser_name:"Lukiro",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Mastrcheap",
            elo: 1596.8119069526883,
            region: "NA",
            slug: "user/1e186b5c",
            confidence: 15,
            position: 29,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Mastrcheap",
            winner_score:3,
            loser_name:"Serene Smile",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Serene Smile",
            rival_wins: 5,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Mastrcheap",
                            winner_score:3,
                            loser_name:"Serene Smile",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Mastrcheap",
                            winner_score:3,
                            loser_name:"Serene Smile",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Mastrcheap",
                            winner_score:3,
                            loser_name:"Serene Smile",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "DaBelowZero",
            elo: 1589.0963188421786,
            region: "NA",
            slug: "user/f2206539",
            confidence: 12,
            position: 30,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"DaBelowZero",
            winner_score:3,
            loser_name:"GEN D",
            loser_score:1
        },

        
        {
            winner_name:"DaBelowZero",
            winner_score:3,
            loser_name:"Shyoshiguy",
            loser_score:0
        },

        
        {
            winner_name:"DaBelowZero",
            winner_score:3,
            loser_name:"Mallaclaqclaq123",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "GEN D",
            rival_wins: 4,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"DaBelowZero",
                            winner_score:3,
                            loser_name:"GEN D",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"DaBelowZero",
                            winner_score:3,
                            loser_name:"GEN D",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"DaBelowZero",
                            winner_score:3,
                            loser_name:"GEN D",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Shyoshiguy",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"DaBelowZero",
                            winner_score:3,
                            loser_name:"Shyoshiguy",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"DaBelowZero",
                            winner_score:3,
                            loser_name:"Shyoshiguy",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Mldorli",
            elo: 1588.2539073981798,
            region: "NA",
            slug: "user/6ea2e0a7",
            confidence: 6,
            position: 31,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Mldorli",
            winner_score:3,
            loser_name:"Gex",
            loser_score:2
        },

        
        {
            winner_name:"Mldorli",
            winner_score:3,
            loser_name:"Anima",
            loser_score:2
        },

        
        {
            winner_name:"Mldorli",
            winner_score:3,
            loser_name:"BUMBACHUNGA",
            loser_score:1
        },

        
        {
            winner_name:"Mldorli",
            winner_score:3,
            loser_name:"Night_Hunter47",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Gex",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Mldorli",
                            winner_score:3,
                            loser_name:"Gex",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Anima",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Mldorli",
                            winner_score:3,
                            loser_name:"Anima",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Surt",
            elo: 1582.7278145285923,
            region: "NA",
            slug: "user/d040bfdf",
            confidence: 4,
            position: 32,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Surt",
            winner_score:3,
            loser_name:"Mr.Lightningbolt",
            loser_score:1
        },

        
        {
            winner_name:"Surt",
            winner_score:3,
            loser_name:"Mr.Lightningbolt",
            loser_score:0
        },

        
        {
            winner_name:"Surt",
            winner_score:3,
            loser_name:"Purps",
            loser_score:0
        },

        
        {
            winner_name:"Surt",
            winner_score:3,
            loser_name:"FLIPPIN OUT",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Mr.Lightningbolt",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Surt",
                            winner_score:3,
                            loser_name:"Mr.Lightningbolt",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Surt",
                            winner_score:3,
                            loser_name:"Mr.Lightningbolt",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Purps",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Surt",
                            winner_score:3,
                            loser_name:"Purps",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "FLIPPIN OUT",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Surt",
                            winner_score:3,
                            loser_name:"FLIPPIN OUT",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Woe90",
            elo: 1567.4675930600147,
            region: "NA",
            slug: "user/ec318e4c",
            confidence: 11,
            position: 33,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Woe90",
            winner_score:3,
            loser_name:"Xeagas",
            loser_score:2
        },

        
        {
            winner_name:"Woe90",
            winner_score:3,
            loser_name:"MobiusRaven",
            loser_score:2
        },

        
        {
            winner_name:"Woe90",
            winner_score:3,
            loser_name:"MobiusRaven",
            loser_score:1
        },

        
        {
            winner_name:"Woe90",
            winner_score:3,
            loser_name:"Zachary Lacy",
            loser_score:0
        },

        
        {
            winner_name:"Woe90",
            winner_score:3,
            loser_name:"DGF",
            loser_score:0
        },

        
        {
            winner_name:"Woe90",
            winner_score:3,
            loser_name:"Basil_Underscore",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "MobiusRaven",
            rival_wins: 2,
            rival_losses:1,
            recent_sets: [
                
                        {
                            winner_name:"Woe90",
                            winner_score:3,
                            loser_name:"MobiusRaven",
                            loser_score:2
                        },
                
                        
                    {
                        loser_name:"Woe90",
                        loser_score:3,
                        winner_name:"MobiusRaven",
                        winner_score:2
                    },
            
                    
                        {
                            winner_name:"Woe90",
                            winner_score:3,
                            loser_name:"MobiusRaven",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "DGF",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Woe90",
                            winner_score:3,
                            loser_name:"DGF",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Woe90",
                            winner_score:3,
                            loser_name:"DGF",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Guapo",
            elo: 1560.5575298220995,
            region: "NA",
            slug: "user/8512922f",
            confidence: 7,
            position: 34,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Guapo",
            winner_score:3,
            loser_name:"Raich",
            loser_score:0
        },

        
        {
            winner_name:"Guapo",
            winner_score:3,
            loser_name:"Big_Tilt",
            loser_score:2
        },

        
        {
            winner_name:"Guapo",
            winner_score:3,
            loser_name:"Soulkitten23",
            loser_score:0
        },

        
        {
            winner_name:"Guapo",
            winner_score:3,
            loser_name:"Sovereign",
            loser_score:0
        },

        
        {
            winner_name:"Guapo",
            winner_score:3,
            loser_name:"Midboss",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Big_Tilt",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Guapo",
                            winner_score:3,
                            loser_name:"Big_Tilt",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Raich",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Guapo",
                            winner_score:3,
                            loser_name:"Raich",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Night",
            elo: 1560.156680603556,
            region: "NA",
            slug: "user/8ae49298",
            confidence: 18,
            position: 35,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Night",
            winner_score:3,
            loser_name:"Mr.Pengu",
            loser_score:2
        },

        
        {
            winner_name:"Night",
            winner_score:3,
            loser_name:"Mr.Pengu",
            loser_score:0
        },

        
        {
            winner_name:"Night",
            winner_score:3,
            loser_name:"BXR",
            loser_score:1
        },

        
        {
            winner_name:"Night",
            winner_score:3,
            loser_name:"jadestar63",
            loser_score:1
        },

        
        {
            winner_name:"Night",
            winner_score:3,
            loser_name:"BrazenWhiteRose",
            loser_score:0
        },

        
        {
            winner_name:"Night",
            winner_score:3,
            loser_name:"Fish Liquor",
            loser_score:0
        },

        
        {
            winner_name:"Night",
            winner_score:3,
            loser_name:"Fish Liquor",
            loser_score:1
        },

        
        {
            winner_name:"Night",
            winner_score:3,
            loser_name:"Shyoshiguy",
            loser_score:0
        },

        
        {
            winner_name:"Night",
            winner_score:3,
            loser_name:"Mcintosh2002",
            loser_score:0
        },

        
        {
            winner_name:"Night",
            winner_score:3,
            loser_name:"Lavender",
            loser_score:0
        },

        
        {
            winner_name:"Night",
            winner_score:3,
            loser_name:"Jay314",
            loser_score:0
        },

        
        {
            winner_name:"Night",
            winner_score:3,
            loser_name:"winderling",
            loser_score:1
        },

        
        {
            winner_name:"Night",
            winner_score:3,
            loser_name:"Mookeh",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Mr.Pengu",
            rival_wins: 2,
            rival_losses:1,
            recent_sets: [
                
                        {
                            winner_name:"Night",
                            winner_score:3,
                            loser_name:"Mr.Pengu",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Night",
                            winner_score:3,
                            loser_name:"Mr.Pengu",
                            loser_score:0
                        },
                
                        
                    {
                        loser_name:"Night",
                        loser_score:3,
                        winner_name:"Mr.Pengu",
                        winner_score:1
                    },
            
                    
            ]
            },

            
            {
            rival_name: "Fish Liquor",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Night",
                            winner_score:3,
                            loser_name:"Fish Liquor",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Night",
                            winner_score:3,
                            loser_name:"Fish Liquor",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Zhen",
            elo: 1555.9556498414681,
            region: "NA",
            slug: "user/2d24630c",
            confidence: 9,
            position: 36,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Zhen",
            winner_score:3,
            loser_name:"Deighta",
            loser_score:0
        },

        
        {
            winner_name:"Zhen",
            winner_score:3,
            loser_name:"Sorana",
            loser_score:0
        },

        
        {
            winner_name:"Zhen",
            winner_score:3,
            loser_name:"JR121",
            loser_score:1
        },

        
        {
            winner_name:"Zhen",
            winner_score:3,
            loser_name:"JR121",
            loser_score:0
        },

        
        {
            winner_name:"Zhen",
            winner_score:3,
            loser_name:"Moose",
            loser_score:1
        },

        
        {
            winner_name:"Zhen",
            winner_score:3,
            loser_name:"Vaporish",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Deighta",
            rival_wins: 1,
            rival_losses:3,
            recent_sets: [
                
                    {
                        loser_name:"Zhen",
                        loser_score:3,
                        winner_name:"Deighta",
                        winner_score:2
                    },
            
                    
                    {
                        loser_name:"Zhen",
                        loser_score:3,
                        winner_name:"Deighta",
                        winner_score:2
                    },
            
                    
                    {
                        loser_name:"Zhen",
                        loser_score:3,
                        winner_name:"Deighta",
                        winner_score:1
                    },
            
                    
            ]
            },

            
            {
            rival_name: "JR121",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Zhen",
                            winner_score:3,
                            loser_name:"JR121",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Zhen",
                            winner_score:3,
                            loser_name:"JR121",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Moose",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Zhen",
                            winner_score:3,
                            loser_name:"Moose",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "RNGG",
            elo: 1554.9509385824679,
            region: "UNK",
            slug: "user/3a7bb97c",
            confidence: 8,
            position: 37,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"RNGG",
            winner_score:3,
            loser_name:"Will Power",
            loser_score:1
        },

        
        {
            winner_name:"RNGG",
            winner_score:3,
            loser_name:"GooeyLagoon",
            loser_score:0
        },

        
        {
            winner_name:"RNGG",
            winner_score:3,
            loser_name:"Spyder_306",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Spyder_306",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"RNGG",
                            winner_score:3,
                            loser_name:"Spyder_306",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"RNGG",
                            winner_score:3,
                            loser_name:"Spyder_306",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Will Power",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"RNGG",
                            winner_score:3,
                            loser_name:"Will Power",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"RNGG",
                            winner_score:3,
                            loser_name:"Will Power",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Cythrin",
            elo: 1552.006368607187,
            region: "NA",
            slug: "user/11c04680",
            confidence: 10,
            position: 38,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Cythrin",
            winner_score:3,
            loser_name:"Intimidaving",
            loser_score:1
        },

        
        {
            winner_name:"Cythrin",
            winner_score:3,
            loser_name:"Intimidaving",
            loser_score:2
        },

        
        {
            winner_name:"Cythrin",
            winner_score:3,
            loser_name:"Do It Mix Tho?",
            loser_score:0
        },

        
        {
            winner_name:"Cythrin",
            winner_score:3,
            loser_name:"Jrock",
            loser_score:2
        },

        
        {
            winner_name:"Cythrin",
            winner_score:3,
            loser_name:"Jrock",
            loser_score:1
        },

        
        {
            winner_name:"Cythrin",
            winner_score:3,
            loser_name:"PhilSchwifty",
            loser_score:1
        },

        
        {
            winner_name:"Cythrin",
            winner_score:3,
            loser_name:"Garryth",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Intimidaving",
            rival_wins: 2,
            rival_losses:2,
            recent_sets: [
                
                    {
                        loser_name:"Cythrin",
                        loser_score:3,
                        winner_name:"Intimidaving",
                        winner_score:2
                    },
            
                    
                        {
                            winner_name:"Cythrin",
                            winner_score:3,
                            loser_name:"Intimidaving",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Cythrin",
                            winner_score:3,
                            loser_name:"Intimidaving",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Jrock",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Cythrin",
                            winner_score:3,
                            loser_name:"Jrock",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Cythrin",
                            winner_score:3,
                            loser_name:"Jrock",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Gex",
            elo: 1551.8918344333579,
            region: "UNK",
            slug: "user/55542af6",
            confidence: 30,
            position: 39,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Gex",
            winner_score:3,
            loser_name:"KingofNinjas789",
            loser_score:2
        },

        
        {
            winner_name:"Gex",
            winner_score:3,
            loser_name:"Anima",
            loser_score:2
        },

        
        {
            winner_name:"Gex",
            winner_score:3,
            loser_name:"E2DEKU",
            loser_score:2
        },

        
        {
            winner_name:"Gex",
            winner_score:3,
            loser_name:"Oguri Cap",
            loser_score:1
        },

        
        {
            winner_name:"Gex",
            winner_score:3,
            loser_name:"Oguri Cap",
            loser_score:0
        },

        
        {
            winner_name:"Gex",
            winner_score:3,
            loser_name:"BUMBACHUNGA",
            loser_score:1
        },

        
        {
            winner_name:"Gex",
            winner_score:3,
            loser_name:"BUMBACHUNGA",
            loser_score:1
        },

        
        {
            winner_name:"Gex",
            winner_score:3,
            loser_name:"SkullRonin13",
            loser_score:1
        },

        
        {
            winner_name:"Gex",
            winner_score:3,
            loser_name:"YUKARIMETA",
            loser_score:1
        },

        
        {
            winner_name:"Gex",
            winner_score:3,
            loser_name:"YUKARIMETA",
            loser_score:1
        },

        
        {
            winner_name:"Gex",
            winner_score:3,
            loser_name:"Troggz93",
            loser_score:1
        },

        
        {
            winner_name:"Gex",
            winner_score:3,
            loser_name:"Reapers Ruling Rat",
            loser_score:0
        },

        
        {
            winner_name:"Gex",
            winner_score:3,
            loser_name:"TheGrizzwald",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "KingofNinjas789",
            rival_wins: 2,
            rival_losses:2,
            recent_sets: [
                
                    {
                        loser_name:"Gex",
                        loser_score:3,
                        winner_name:"KingofNinjas789",
                        winner_score:0
                    },
            
                    
                        {
                            winner_name:"Gex",
                            winner_score:3,
                            loser_name:"KingofNinjas789",
                            loser_score:2
                        },
                
                        
                    {
                        loser_name:"Gex",
                        loser_score:3,
                        winner_name:"KingofNinjas789",
                        winner_score:0
                    },
            
                    
            ]
            },

            
            {
            rival_name: "E2DEKU",
            rival_wins: 1,
            rival_losses:2,
            recent_sets: [
                
                        {
                            winner_name:"Gex",
                            winner_score:3,
                            loser_name:"E2DEKU",
                            loser_score:2
                        },
                
                        
                    {
                        loser_name:"Gex",
                        loser_score:3,
                        winner_name:"E2DEKU",
                        winner_score:2
                    },
            
                    
                    {
                        loser_name:"Gex",
                        loser_score:3,
                        winner_name:"E2DEKU",
                        winner_score:1
                    },
            
                    
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Oolong",
            elo: 1548.4247899679328,
            region: "NA",
            slug: "user/6aa40c20",
            confidence: 4,
            position: 40,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Oolong",
            winner_score:3,
            loser_name:"Jaey",
            loser_score:0
        },

        
        {
            winner_name:"Oolong",
            winner_score:3,
            loser_name:"Laquai",
            loser_score:0
        },

        
        {
            winner_name:"Oolong",
            winner_score:3,
            loser_name:"avaunt",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "avaunt",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Oolong",
                            winner_score:3,
                            loser_name:"avaunt",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Laquai",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Oolong",
                            winner_score:3,
                            loser_name:"Laquai",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "BingDiaoQWQ",
            elo: 1547.2631997092885,
            region: "ASIA",
            slug: "user/6bb4bdb4",
            confidence: 13,
            position: 41,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"BingDiaoQWQ",
            winner_score:3,
            loser_name:"izank11",
            loser_score:0
        },

        
        {
            winner_name:"BingDiaoQWQ",
            winner_score:3,
            loser_name:"izank11",
            loser_score:2
        },

        
        {
            winner_name:"BingDiaoQWQ",
            winner_score:3,
            loser_name:"izank11",
            loser_score:1
        },

        
        {
            winner_name:"BingDiaoQWQ",
            winner_score:3,
            loser_name:"SleepyheadDX",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "izank11",
            rival_wins: 6,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"BingDiaoQWQ",
                            winner_score:3,
                            loser_name:"izank11",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"BingDiaoQWQ",
                            winner_score:3,
                            loser_name:"izank11",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"BingDiaoQWQ",
                            winner_score:3,
                            loser_name:"izank11",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "SleepyheadDX",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"BingDiaoQWQ",
                            winner_score:3,
                            loser_name:"SleepyheadDX",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "JuneBug",
            elo: 1545.0377685396331,
            region: "NA",
            slug: "user/b51b59bf",
            confidence: 8,
            position: 42,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"JuneBug",
            winner_score:3,
            loser_name:"Laspanditas",
            loser_score:2
        },

        
        {
            winner_name:"JuneBug",
            winner_score:3,
            loser_name:"nebbu",
            loser_score:0
        },

        
        {
            winner_name:"JuneBug",
            winner_score:3,
            loser_name:"CrimShade",
            loser_score:2
        },

        
        {
            winner_name:"JuneBug",
            winner_score:3,
            loser_name:"AzureBlaze",
            loser_score:1
        },

        
        {
            winner_name:"JuneBug",
            winner_score:3,
            loser_name:"Takahiro",
            loser_score:0
        },

        
        {
            winner_name:"JuneBug",
            winner_score:3,
            loser_name:"talking_chicken",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Laspanditas",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"JuneBug",
                            winner_score:3,
                            loser_name:"Laspanditas",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "nebbu",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"JuneBug",
                            winner_score:3,
                            loser_name:"nebbu",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "The_Pixel_Traveler",
            elo: 1544.8370327991938,
            region: "NA",
            slug: "user/0c7adfa0",
            confidence: 10,
            position: 43,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"The_Pixel_Traveler",
            winner_score:3,
            loser_name:"LuchikaDRS",
            loser_score:0
        },

        
        {
            winner_name:"The_Pixel_Traveler",
            winner_score:3,
            loser_name:"FenneccyFoxMV",
            loser_score:1
        },

        
        {
            winner_name:"The_Pixel_Traveler",
            winner_score:3,
            loser_name:"BUMBACHUNGA",
            loser_score:0
        },

        
        {
            winner_name:"The_Pixel_Traveler",
            winner_score:3,
            loser_name:"CoolmasterJG",
            loser_score:0
        },

        
        {
            winner_name:"The_Pixel_Traveler",
            winner_score:3,
            loser_name:"CoolmasterJG",
            loser_score:1
        },

        
        {
            winner_name:"The_Pixel_Traveler",
            winner_score:3,
            loser_name:"Night_Hunter47",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "CoolmasterJG",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"The_Pixel_Traveler",
                            winner_score:3,
                            loser_name:"CoolmasterJG",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"The_Pixel_Traveler",
                            winner_score:3,
                            loser_name:"CoolmasterJG",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "LuchikaDRS",
            rival_wins: 1,
            rival_losses:1,
            recent_sets: [
                
                    {
                        loser_name:"The_Pixel_Traveler",
                        loser_score:3,
                        winner_name:"LuchikaDRS",
                        winner_score:1
                    },
            
                    
                        {
                            winner_name:"The_Pixel_Traveler",
                            winner_score:3,
                            loser_name:"LuchikaDRS",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Anima",
            elo: 1543.3431893094537,
            region: "NA",
            slug: "user/baf89dd1",
            confidence: 9,
            position: 44,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Anima",
            winner_score:3,
            loser_name:"Oguri Cap",
            loser_score:1
        },

        
        {
            winner_name:"Anima",
            winner_score:3,
            loser_name:"SSBSonic",
            loser_score:2
        },

        
        {
            winner_name:"Anima",
            winner_score:3,
            loser_name:"Mehkifan",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "SSBSonic",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Anima",
                            winner_score:3,
                            loser_name:"SSBSonic",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Oguri Cap",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Anima",
                            winner_score:3,
                            loser_name:"Oguri Cap",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Neptastic",
            elo: 1542.5505907531328,
            region: "NA",
            slug: "user/68bf3255",
            confidence: 12,
            position: 45,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Neptastic",
            winner_score:3,
            loser_name:"Gex",
            loser_score:2
        },

        
        {
            winner_name:"Neptastic",
            winner_score:3,
            loser_name:"E2DEKU",
            loser_score:2
        },

        
        {
            winner_name:"Neptastic",
            winner_score:3,
            loser_name:"bweans",
            loser_score:1
        },

        
        {
            winner_name:"Neptastic",
            winner_score:3,
            loser_name:"YUKARIMETA",
            loser_score:0
        },

        
        {
            winner_name:"Neptastic",
            winner_score:3,
            loser_name:"Yanase Koi",
            loser_score:0
        },

        
        {
            winner_name:"Neptastic",
            winner_score:3,
            loser_name:"Pillowtalk",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Yanase Koi",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Neptastic",
                            winner_score:3,
                            loser_name:"Yanase Koi",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "HCShark10",
            elo: 1540.2405670593428,
            region: "NA",
            slug: "user/4595b8d4",
            confidence: 7,
            position: 46,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"HCShark10",
            winner_score:3,
            loser_name:"Cythrin",
            loser_score:0
        },

        
        {
            winner_name:"HCShark10",
            winner_score:3,
            loser_name:"Intimidaving",
            loser_score:1
        },

        
        {
            winner_name:"HCShark10",
            winner_score:3,
            loser_name:"Intimidaving",
            loser_score:0
        },

        
        {
            winner_name:"HCShark10",
            winner_score:3,
            loser_name:"Do It Mix Tho?",
            loser_score:0
        },

        
        {
            winner_name:"HCShark10",
            winner_score:3,
            loser_name:"Jrock",
            loser_score:0
        },

        
        {
            winner_name:"HCShark10",
            winner_score:3,
            loser_name:"Cytosine",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Intimidaving",
            rival_wins: 2,
            rival_losses:1,
            recent_sets: [
                
                        {
                            winner_name:"HCShark10",
                            winner_score:3,
                            loser_name:"Intimidaving",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"HCShark10",
                            winner_score:3,
                            loser_name:"Intimidaving",
                            loser_score:0
                        },
                
                        
                    {
                        loser_name:"HCShark10",
                        loser_score:3,
                        winner_name:"Intimidaving",
                        winner_score:2
                    },
            
                    
            ]
            },

            
            {
            rival_name: "Cythrin",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"HCShark10",
                            winner_score:3,
                            loser_name:"Cythrin",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Jrock",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"HCShark10",
                            winner_score:3,
                            loser_name:"Jrock",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Markava",
            elo: 1539.935688134739,
            region: "NA",
            slug: "user/a839ceae",
            confidence: 3,
            position: 47,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Markava",
            winner_score:3,
            loser_name:"Darklight",
            loser_score:2
        },

        
        {
            winner_name:"Markava",
            winner_score:3,
            loser_name:"Darklight",
            loser_score:0
        },

        
        {
            winner_name:"Markava",
            winner_score:3,
            loser_name:"Mage",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Darklight",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Markava",
                            winner_score:3,
                            loser_name:"Darklight",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Markava",
                            winner_score:3,
                            loser_name:"Darklight",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Mage",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Markava",
                            winner_score:3,
                            loser_name:"Mage",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Snake Eater",
            elo: 1539.9356646314106,
            region: "NA",
            slug: "user/63d5cb8d",
            confidence: 3,
            position: 48,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Snake Eater",
            winner_score:3,
            loser_name:"yameteAsh",
            loser_score:1
        },

        
        {
            winner_name:"Snake Eater",
            winner_score:3,
            loser_name:"yameteAsh",
            loser_score:0
        },

        
        {
            winner_name:"Snake Eater",
            winner_score:3,
            loser_name:"RavenCaol",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "yameteAsh",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Snake Eater",
                            winner_score:3,
                            loser_name:"yameteAsh",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Snake Eater",
                            winner_score:3,
                            loser_name:"yameteAsh",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "RavenCaol",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Snake Eater",
                            winner_score:3,
                            loser_name:"RavenCaol",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "MysteryRacer21",
            elo: 1538.5943246185773,
            region: "UNK",
            slug: "user/acdcd517",
            confidence: 12,
            position: 49,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"MysteryRacer21",
            winner_score:3,
            loser_name:"LuckyNaegi",
            loser_score:2
        },

        
        {
            winner_name:"MysteryRacer21",
            winner_score:3,
            loser_name:"Canned",
            loser_score:1
        },

        
        {
            winner_name:"MysteryRacer21",
            winner_score:3,
            loser_name:"Jazzcuzzi",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "LuckyNaegi",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"MysteryRacer21",
                            winner_score:3,
                            loser_name:"LuckyNaegi",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Canned",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"MysteryRacer21",
                            winner_score:3,
                            loser_name:"Canned",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Intimidaving",
            elo: 1535.2932904778233,
            region: "NA",
            slug: "user/e896ee0b",
            confidence: 16,
            position: 50,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Intimidaving",
            winner_score:3,
            loser_name:"Cythrin",
            loser_score:2
        },

        
        {
            winner_name:"Intimidaving",
            winner_score:3,
            loser_name:"Cythrin",
            loser_score:0
        },

        
        {
            winner_name:"Intimidaving",
            winner_score:3,
            loser_name:"Oolong",
            loser_score:0
        },

        
        {
            winner_name:"Intimidaving",
            winner_score:3,
            loser_name:"HCShark10",
            loser_score:2
        },

        
        {
            winner_name:"Intimidaving",
            winner_score:3,
            loser_name:"Jaey",
            loser_score:0
        },

        
        {
            winner_name:"Intimidaving",
            winner_score:3,
            loser_name:"Jrock",
            loser_score:1
        },

        
        {
            winner_name:"Intimidaving",
            winner_score:3,
            loser_name:"Laquai",
            loser_score:0
        },

        
        {
            winner_name:"Intimidaving",
            winner_score:3,
            loser_name:"Samael",
            loser_score:0
        },

        
        {
            winner_name:"Intimidaving",
            winner_score:3,
            loser_name:"avaunt",
            loser_score:0
        },

        
        {
            winner_name:"Intimidaving",
            winner_score:3,
            loser_name:"Cytosine",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Cythrin",
            rival_wins: 2,
            rival_losses:2,
            recent_sets: [
                
                        {
                            winner_name:"Intimidaving",
                            winner_score:3,
                            loser_name:"Cythrin",
                            loser_score:2
                        },
                
                        
                    {
                        loser_name:"Intimidaving",
                        loser_score:3,
                        winner_name:"Cythrin",
                        winner_score:1
                    },
            
                    
                    {
                        loser_name:"Intimidaving",
                        loser_score:3,
                        winner_name:"Cythrin",
                        winner_score:2
                    },
            
                    
            ]
            },

            
            {
            rival_name: "HCShark10",
            rival_wins: 1,
            rival_losses:2,
            recent_sets: [
                
                    {
                        loser_name:"Intimidaving",
                        loser_score:3,
                        winner_name:"HCShark10",
                        winner_score:1
                    },
            
                    
                    {
                        loser_name:"Intimidaving",
                        loser_score:3,
                        winner_name:"HCShark10",
                        winner_score:0
                    },
            
                    
                        {
                            winner_name:"Intimidaving",
                            winner_score:3,
                            loser_name:"HCShark10",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Samael",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Intimidaving",
                            winner_score:3,
                            loser_name:"Samael",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Kitasan Black",
            elo: 1531.422219184979,
            region: "NA",
            slug: "user/1c7daef6",
            confidence: 8,
            position: 51,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Kitasan Black",
            winner_score:3,
            loser_name:"Zrrkon",
            loser_score:0
        },

        
        {
            winner_name:"Kitasan Black",
            winner_score:3,
            loser_name:"Ceasar little",
            loser_score:0
        },

        
        {
            winner_name:"Kitasan Black",
            winner_score:3,
            loser_name:"Fish Liquor",
            loser_score:1
        },

        
        {
            winner_name:"Kitasan Black",
            winner_score:3,
            loser_name:"E30",
            loser_score:2
        },

        
        {
            winner_name:"Kitasan Black",
            winner_score:3,
            loser_name:"Lavender",
            loser_score:1
        },

        
        {
            winner_name:"Kitasan Black",
            winner_score:3,
            loser_name:"Zarlet",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Ceasar little",
            rival_wins: 1,
            rival_losses:1,
            recent_sets: [
                
                        {
                            winner_name:"Kitasan Black",
                            winner_score:3,
                            loser_name:"Ceasar little",
                            loser_score:0
                        },
                
                        
                    {
                        loser_name:"Kitasan Black",
                        loser_score:3,
                        winner_name:"Ceasar little",
                        winner_score:2
                    },
            
                    
            ]
            },

            
            {
            rival_name: "Lavender",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Kitasan Black",
                            winner_score:3,
                            loser_name:"Lavender",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "jadestar63",
            elo: 1524.5955730539968,
            region: "NA",
            slug: "user/1a73f5dc",
            confidence: 22,
            position: 52,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"jadestar63",
            winner_score:3,
            loser_name:"BXR",
            loser_score:2
        },

        
        {
            winner_name:"jadestar63",
            winner_score:3,
            loser_name:"Zrrkon",
            loser_score:2
        },

        
        {
            winner_name:"jadestar63",
            winner_score:3,
            loser_name:"Yat0ro",
            loser_score:0
        },

        
        {
            winner_name:"jadestar63",
            winner_score:3,
            loser_name:"Fish Liquor",
            loser_score:0
        },

        
        {
            winner_name:"jadestar63",
            winner_score:3,
            loser_name:"Shyoshiguy",
            loser_score:2
        },

        
        {
            winner_name:"jadestar63",
            winner_score:3,
            loser_name:"Lavender",
            loser_score:2
        },

        
        {
            winner_name:"jadestar63",
            winner_score:3,
            loser_name:"EinAblaze",
            loser_score:2
        },

        
        {
            winner_name:"jadestar63",
            winner_score:3,
            loser_name:"LilSoonerFanInMO",
            loser_score:2
        },

        
        {
            winner_name:"jadestar63",
            winner_score:3,
            loser_name:"Vurger",
            loser_score:0
        },

        
        {
            winner_name:"jadestar63",
            winner_score:3,
            loser_name:"Tron_ultimate_XX",
            loser_score:0
        },

        
        {
            winner_name:"jadestar63",
            winner_score:3,
            loser_name:"Tron_ultimate_XX",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Zrrkon",
            rival_wins: 2,
            rival_losses:2,
            recent_sets: [
                
                    {
                        loser_name:"jadestar63",
                        loser_score:3,
                        winner_name:"Zrrkon",
                        winner_score:1
                    },
            
                    
                        {
                            winner_name:"jadestar63",
                            winner_score:3,
                            loser_name:"Zrrkon",
                            loser_score:2
                        },
                
                        
                    {
                        loser_name:"jadestar63",
                        loser_score:3,
                        winner_name:"Zrrkon",
                        winner_score:1
                    },
            
                    
            ]
            },

            
            {
            rival_name: "Tron_ultimate_XX",
            rival_wins: 3,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"jadestar63",
                            winner_score:3,
                            loser_name:"Tron_ultimate_XX",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"jadestar63",
                            winner_score:3,
                            loser_name:"Tron_ultimate_XX",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"jadestar63",
                            winner_score:3,
                            loser_name:"Tron_ultimate_XX",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Occurring Gap",
            elo: 1522.5594033821858,
            region: "NA",
            slug: "user/6dc179d6",
            confidence: 12,
            position: 53,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Occurring Gap",
            winner_score:3,
            loser_name:"jadestar63",
            loser_score:1
        },

        
        {
            winner_name:"Occurring Gap",
            winner_score:3,
            loser_name:"Zrrkon",
            loser_score:1
        },

        
        {
            winner_name:"Occurring Gap",
            winner_score:3,
            loser_name:"Fish Liquor",
            loser_score:1
        },

        
        {
            winner_name:"Occurring Gap",
            winner_score:3,
            loser_name:"Lavender",
            loser_score:2
        },

        
        {
            winner_name:"Occurring Gap",
            winner_score:3,
            loser_name:"Vurger",
            loser_score:0
        },

        
        {
            winner_name:"Occurring Gap",
            winner_score:3,
            loser_name:"Forgoten",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Zrrkon",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Occurring Gap",
                            winner_score:3,
                            loser_name:"Zrrkon",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Occurring Gap",
                            winner_score:3,
                            loser_name:"Zrrkon",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "jadestar63",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Occurring Gap",
                            winner_score:3,
                            loser_name:"jadestar63",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Occurring Gap",
                            winner_score:3,
                            loser_name:"jadestar63",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Lavender",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Occurring Gap",
                            winner_score:3,
                            loser_name:"Lavender",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Occurring Gap",
                            winner_score:3,
                            loser_name:"Lavender",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Sprite",
            elo: 1517.6177300857905,
            region: "NA",
            slug: "user/189e57fd",
            confidence: 19,
            position: 54,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Sprite",
            winner_score:3,
            loser_name:"KingofNinjas789",
            loser_score:1
        },

        
        {
            winner_name:"Sprite",
            winner_score:3,
            loser_name:"Sonikun",
            loser_score:0
        },

        
        {
            winner_name:"Sprite",
            winner_score:3,
            loser_name:"Sonikun",
            loser_score:2
        },

        
        {
            winner_name:"Sprite",
            winner_score:3,
            loser_name:"Oguri Cap",
            loser_score:0
        },

        
        {
            winner_name:"Sprite",
            winner_score:3,
            loser_name:"BUMBACHUNGA",
            loser_score:1
        },

        
        {
            winner_name:"Sprite",
            winner_score:3,
            loser_name:"Kanzuki",
            loser_score:0
        },

        
        {
            winner_name:"Sprite",
            winner_score:3,
            loser_name:"LuckyNaegi",
            loser_score:0
        },

        
        {
            winner_name:"Sprite",
            winner_score:3,
            loser_name:"FGCConex",
            loser_score:0
        },

        
        {
            winner_name:"Sprite",
            winner_score:3,
            loser_name:"Troggz93",
            loser_score:0
        },

        
        {
            winner_name:"Sprite",
            winner_score:3,
            loser_name:"Reapers Ruling Rat",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Sonikun",
            rival_wins: 2,
            rival_losses:1,
            recent_sets: [
                
                        {
                            winner_name:"Sprite",
                            winner_score:3,
                            loser_name:"Sonikun",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Sprite",
                            winner_score:3,
                            loser_name:"Sonikun",
                            loser_score:2
                        },
                
                        
                    {
                        loser_name:"Sprite",
                        loser_score:3,
                        winner_name:"Sonikun",
                        winner_score:2
                    },
            
                    
            ]
            },

            
            {
            rival_name: "KingofNinjas789",
            rival_wins: 1,
            rival_losses:2,
            recent_sets: [
                
                        {
                            winner_name:"Sprite",
                            winner_score:3,
                            loser_name:"KingofNinjas789",
                            loser_score:1
                        },
                
                        
                    {
                        loser_name:"Sprite",
                        loser_score:3,
                        winner_name:"KingofNinjas789",
                        winner_score:1
                    },
            
                    
                    {
                        loser_name:"Sprite",
                        loser_score:3,
                        winner_name:"KingofNinjas789",
                        winner_score:1
                    },
            
                    
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Lotad",
            elo: 1514.8163690104777,
            region: "NA",
            slug: "user/a85715a4",
            confidence: 7,
            position: 55,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Lotad",
            winner_score:3,
            loser_name:"BUMBACHUNGA",
            loser_score:1
        },

        
        {
            winner_name:"Lotad",
            winner_score:3,
            loser_name:"BUMBACHUNGA",
            loser_score:0
        },

        
        {
            winner_name:"Lotad",
            winner_score:3,
            loser_name:"LuckyNaegi",
            loser_score:0
        },

        
        {
            winner_name:"Lotad",
            winner_score:3,
            loser_name:"LuckyNaegi",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "LuckyNaegi",
            rival_wins: 3,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Lotad",
                            winner_score:3,
                            loser_name:"LuckyNaegi",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Lotad",
                            winner_score:3,
                            loser_name:"LuckyNaegi",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Lotad",
                            winner_score:3,
                            loser_name:"LuckyNaegi",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "BUMBACHUNGA",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Lotad",
                            winner_score:3,
                            loser_name:"BUMBACHUNGA",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Lotad",
                            winner_score:3,
                            loser_name:"BUMBACHUNGA",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "E2DEKU",
            elo: 1513.714843051198,
            region: "NA",
            slug: "user/29555b35",
            confidence: 46,
            position: 56,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"E2DEKU",
            winner_score:3,
            loser_name:"Gex",
            loser_score:2
        },

        
        {
            winner_name:"E2DEKU",
            winner_score:3,
            loser_name:"Gex",
            loser_score:1
        },

        
        {
            winner_name:"E2DEKU",
            winner_score:3,
            loser_name:"The_Pixel_Traveler",
            loser_score:2
        },

        
        {
            winner_name:"E2DEKU",
            winner_score:3,
            loser_name:"MysteryRacer21",
            loser_score:2
        },

        
        {
            winner_name:"E2DEKU",
            winner_score:3,
            loser_name:"thechriss2004s",
            loser_score:0
        },

        
        {
            winner_name:"E2DEKU",
            winner_score:3,
            loser_name:"Fish Liquor",
            loser_score:1
        },

        
        {
            winner_name:"E2DEKU",
            winner_score:3,
            loser_name:"Oguri Cap",
            loser_score:0
        },

        
        {
            winner_name:"E2DEKU",
            winner_score:3,
            loser_name:"Oguri Cap",
            loser_score:0
        },

        
        {
            winner_name:"E2DEKU",
            winner_score:3,
            loser_name:"BUMBACHUNGA",
            loser_score:1
        },

        
        {
            winner_name:"E2DEKU",
            winner_score:3,
            loser_name:"BUMBACHUNGA",
            loser_score:0
        },

        
        {
            winner_name:"E2DEKU",
            winner_score:3,
            loser_name:"Rennikz",
            loser_score:0
        },

        
        {
            winner_name:"E2DEKU",
            winner_score:3,
            loser_name:"SkullRonin13",
            loser_score:1
        },

        
        {
            winner_name:"E2DEKU",
            winner_score:3,
            loser_name:"LuckyNaegi",
            loser_score:1
        },

        
        {
            winner_name:"E2DEKU",
            winner_score:3,
            loser_name:"Canned",
            loser_score:1
        },

        
        {
            winner_name:"E2DEKU",
            winner_score:3,
            loser_name:"JGotchaBEEzy",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Rodimus Prime",
            rival_wins: 5,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"E2DEKU",
                            winner_score:3,
                            loser_name:"Rodimus Prime",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"E2DEKU",
                            winner_score:3,
                            loser_name:"Rodimus Prime",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"E2DEKU",
                            winner_score:3,
                            loser_name:"Rodimus Prime",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Patneko",
            rival_wins: 5,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"E2DEKU",
                            winner_score:3,
                            loser_name:"Patneko",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"E2DEKU",
                            winner_score:3,
                            loser_name:"Patneko",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"E2DEKU",
                            winner_score:3,
                            loser_name:"Patneko",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "MegMari_OTP",
            elo: 1509.2107654817537,
            region: "NA",
            slug: "user/ded8d290",
            confidence: 3,
            position: 57,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"MegMari_OTP",
            winner_score:3,
            loser_name:"JuneBug",
            loser_score:0
        },

        
        {
            winner_name:"MegMari_OTP",
            winner_score:3,
            loser_name:"tdog_93",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "JuneBug",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"MegMari_OTP",
                            winner_score:3,
                            loser_name:"JuneBug",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "tdog_93",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"MegMari_OTP",
                            winner_score:3,
                            loser_name:"tdog_93",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Laspanditas",
            elo: 1508.8883206536786,
            region: "NA",
            slug: "user/234bd946",
            confidence: 15,
            position: 58,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Laspanditas",
            winner_score:3,
            loser_name:"Nago",
            loser_score:2
        },

        
        {
            winner_name:"Laspanditas",
            winner_score:3,
            loser_name:"nebbu",
            loser_score:1
        },

        
        {
            winner_name:"Laspanditas",
            winner_score:3,
            loser_name:"lupeslounge",
            loser_score:0
        },

        
        {
            winner_name:"Laspanditas",
            winner_score:3,
            loser_name:"lupeslounge",
            loser_score:1
        },

        
        {
            winner_name:"Laspanditas",
            winner_score:3,
            loser_name:"AzureBlaze",
            loser_score:0
        },

        
        {
            winner_name:"Laspanditas",
            winner_score:3,
            loser_name:"Sanaito",
            loser_score:0
        },

        
        {
            winner_name:"Laspanditas",
            winner_score:3,
            loser_name:"Hee-Homeboy",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Hee-Homeboy",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Laspanditas",
                            winner_score:3,
                            loser_name:"Hee-Homeboy",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Laspanditas",
                            winner_score:3,
                            loser_name:"Hee-Homeboy",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Nago",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Laspanditas",
                            winner_score:3,
                            loser_name:"Nago",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Laspanditas",
                            winner_score:3,
                            loser_name:"Nago",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Tucky",
            elo: 1494.196939818608,
            region: "NA",
            slug: "user/3ee16c36",
            confidence: 2,
            position: 59,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Tucky",
            winner_score:3,
            loser_name:"Shoji",
            loser_score:2
        },

        
        {
            winner_name:"Tucky",
            winner_score:3,
            loser_name:"fancytuna",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "fancytuna",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Tucky",
                            winner_score:3,
                            loser_name:"fancytuna",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Shoji",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Tucky",
                            winner_score:3,
                            loser_name:"Shoji",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "thechriss2004s",
            elo: 1493.9624435329026,
            region: "UNK",
            slug: "user/c2944890",
            confidence: 24,
            position: 60,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"thechriss2004s",
            winner_score:3,
            loser_name:"Ace Wonder",
            loser_score:2
        },

        
        {
            winner_name:"thechriss2004s",
            winner_score:3,
            loser_name:"BUMBACHUNGA",
            loser_score:0
        },

        
        {
            winner_name:"thechriss2004s",
            winner_score:3,
            loser_name:"EX Falchion",
            loser_score:0
        },

        
        {
            winner_name:"thechriss2004s",
            winner_score:3,
            loser_name:"Wool",
            loser_score:1
        },

        
        {
            winner_name:"thechriss2004s",
            winner_score:3,
            loser_name:"SABER",
            loser_score:0
        },

        
        {
            winner_name:"thechriss2004s",
            winner_score:3,
            loser_name:"Spyder_306",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Ace Wonder",
            rival_wins: 5,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"thechriss2004s",
                            winner_score:3,
                            loser_name:"Ace Wonder",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"thechriss2004s",
                            winner_score:3,
                            loser_name:"Ace Wonder",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"thechriss2004s",
                            winner_score:3,
                            loser_name:"Ace Wonder",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "DreemWyvern",
            elo: 1493.434178780161,
            region: "NA",
            slug: "user/3e6d4bda",
            confidence: 6,
            position: 61,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"DreemWyvern",
            winner_score:3,
            loser_name:"Xeagas",
            loser_score:2
        },

        
        {
            winner_name:"DreemWyvern",
            winner_score:3,
            loser_name:"amberrr",
            loser_score:1
        },

        
        {
            winner_name:"DreemWyvern",
            winner_score:3,
            loser_name:"Lucy the Lamia",
            loser_score:0
        },

        
        {
            winner_name:"DreemWyvern",
            winner_score:3,
            loser_name:"Scrappy Sensei",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Xeagas",
            rival_wins: 2,
            rival_losses:1,
            recent_sets: [
                
                        {
                            winner_name:"DreemWyvern",
                            winner_score:3,
                            loser_name:"Xeagas",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"DreemWyvern",
                            winner_score:3,
                            loser_name:"Xeagas",
                            loser_score:2
                        },
                
                        
                    {
                        loser_name:"DreemWyvern",
                        loser_score:3,
                        winner_name:"Xeagas",
                        winner_score:1
                    },
            
                    
            ]
            },

            
            {
            rival_name: "amberrr",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"DreemWyvern",
                            winner_score:3,
                            loser_name:"amberrr",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Scrappy Sensei",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"DreemWyvern",
                            winner_score:3,
                            loser_name:"Scrappy Sensei",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "FenneccyFoxMV",
            elo: 1489.6402652257461,
            region: "NA",
            slug: "user/b7c99cb3",
            confidence: 16,
            position: 62,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"FenneccyFoxMV",
            winner_score:3,
            loser_name:"Gex",
            loser_score:0
        },

        
        {
            winner_name:"FenneccyFoxMV",
            winner_score:3,
            loser_name:"Neptastic",
            loser_score:1
        },

        
        {
            winner_name:"FenneccyFoxMV",
            winner_score:3,
            loser_name:"thechriss2004s",
            loser_score:1
        },

        
        {
            winner_name:"FenneccyFoxMV",
            winner_score:3,
            loser_name:"Weeb-King",
            loser_score:0
        },

        
        {
            winner_name:"FenneccyFoxMV",
            winner_score:3,
            loser_name:"Oguri Cap",
            loser_score:0
        },

        
        {
            winner_name:"FenneccyFoxMV",
            winner_score:3,
            loser_name:"hotdog8642",
            loser_score:0
        },

        
        {
            winner_name:"FenneccyFoxMV",
            winner_score:3,
            loser_name:"Cow",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Cow",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"FenneccyFoxMV",
                            winner_score:3,
                            loser_name:"Cow",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"FenneccyFoxMV",
                            winner_score:3,
                            loser_name:"Cow",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Weeb-King",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"FenneccyFoxMV",
                            winner_score:3,
                            loser_name:"Weeb-King",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"FenneccyFoxMV",
                            winner_score:3,
                            loser_name:"Weeb-King",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Jaey",
            elo: 1488.7467204072323,
            region: "NA",
            slug: "user/bf2e81fb",
            confidence: 7,
            position: 63,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Jaey",
            winner_score:3,
            loser_name:"UpgradetheThing",
            loser_score:0
        },

        
        {
            winner_name:"Jaey",
            winner_score:3,
            loser_name:"UpgradetheThing",
            loser_score:1
        },

        
        {
            winner_name:"Jaey",
            winner_score:3,
            loser_name:"Laquai",
            loser_score:1
        },

        
        {
            winner_name:"Jaey",
            winner_score:3,
            loser_name:"avaunt",
            loser_score:0
        },

        
        {
            winner_name:"Jaey",
            winner_score:3,
            loser_name:"HyperDarkAwesome",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "UpgradetheThing",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Jaey",
                            winner_score:3,
                            loser_name:"UpgradetheThing",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Jaey",
                            winner_score:3,
                            loser_name:"UpgradetheThing",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "HyperDarkAwesome",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Jaey",
                            winner_score:3,
                            loser_name:"HyperDarkAwesome",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Laquai",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Jaey",
                            winner_score:3,
                            loser_name:"Laquai",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "BananaFrosty",
            elo: 1487.0040830972248,
            region: "NA",
            slug: "user/7d3e3708",
            confidence: 4,
            position: 64,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"BananaFrosty",
            winner_score:3,
            loser_name:"Jdragonmaster",
            loser_score:1
        },

        
        {
            winner_name:"BananaFrosty",
            winner_score:3,
            loser_name:"Jayckqup",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Jdragonmaster",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"BananaFrosty",
                            winner_score:3,
                            loser_name:"Jdragonmaster",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"BananaFrosty",
                            winner_score:3,
                            loser_name:"Jdragonmaster",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Jayckqup",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"BananaFrosty",
                            winner_score:3,
                            loser_name:"Jayckqup",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Zrrkon",
            elo: 1484.846388201875,
            region: "NA",
            slug: "user/6db54991",
            confidence: 16,
            position: 65,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Zrrkon",
            winner_score:3,
            loser_name:"jadestar63",
            loser_score:1
        },

        
        {
            winner_name:"Zrrkon",
            winner_score:3,
            loser_name:"Yat0ro",
            loser_score:0
        },

        
        {
            winner_name:"Zrrkon",
            winner_score:3,
            loser_name:"Yat0ro",
            loser_score:0
        },

        
        {
            winner_name:"Zrrkon",
            winner_score:3,
            loser_name:"Fish Liquor",
            loser_score:1
        },

        
        {
            winner_name:"Zrrkon",
            winner_score:3,
            loser_name:"Shyoshiguy",
            loser_score:0
        },

        
        {
            winner_name:"Zrrkon",
            winner_score:3,
            loser_name:"Dr.Naomi's Nice Naturals",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "jadestar63",
            rival_wins: 2,
            rival_losses:2,
            recent_sets: [
                
                        {
                            winner_name:"Zrrkon",
                            winner_score:3,
                            loser_name:"jadestar63",
                            loser_score:1
                        },
                
                        
                    {
                        loser_name:"Zrrkon",
                        loser_score:3,
                        winner_name:"jadestar63",
                        winner_score:2
                    },
            
                    
                        {
                            winner_name:"Zrrkon",
                            winner_score:3,
                            loser_name:"jadestar63",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Yat0ro",
            rival_wins: 3,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Zrrkon",
                            winner_score:3,
                            loser_name:"Yat0ro",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Zrrkon",
                            winner_score:3,
                            loser_name:"Yat0ro",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Zrrkon",
                            winner_score:3,
                            loser_name:"Yat0ro",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "L'Winner",
            elo: 1483.467959544252,
            region: "OCE",
            slug: "user/6cac5c3a",
            confidence: 8,
            position: 66,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"L'Winner",
            winner_score:3,
            loser_name:"Raoden",
            loser_score:2
        },

        
        {
            winner_name:"L'Winner",
            winner_score:3,
            loser_name:"Ranga",
            loser_score:0
        },

        
        {
            winner_name:"L'Winner",
            winner_score:3,
            loser_name:"wicca",
            loser_score:0
        },

        
        {
            winner_name:"L'Winner",
            winner_score:3,
            loser_name:"wicca",
            loser_score:1
        },

        
        {
            winner_name:"L'Winner",
            winner_score:3,
            loser_name:"iDeeKay",
            loser_score:1
        },

        
        {
            winner_name:"L'Winner",
            winner_score:3,
            loser_name:"Keanu",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Raoden",
            rival_wins: 1,
            rival_losses:1,
            recent_sets: [
                
                        {
                            winner_name:"L'Winner",
                            winner_score:3,
                            loser_name:"Raoden",
                            loser_score:2
                        },
                
                        
                    {
                        loser_name:"L'Winner",
                        loser_score:3,
                        winner_name:"Raoden",
                        winner_score:1
                    },
            
                    
            ]
            },

            
            {
            rival_name: "wicca",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"L'Winner",
                            winner_score:3,
                            loser_name:"wicca",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"L'Winner",
                            winner_score:3,
                            loser_name:"wicca",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Hakari882",
            elo: 1479.4907703896881,
            region: "ASIA",
            slug: "user/2e632b3e",
            confidence: 4,
            position: 67,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Hakari882",
            winner_score:3,
            loser_name:"Hinotoriz",
            loser_score:2
        },

        
        {
            winner_name:"Hakari882",
            winner_score:3,
            loser_name:"BetaTester881",
            loser_score:1
        },

        
        {
            winner_name:"Hakari882",
            winner_score:3,
            loser_name:"PHI",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Hinotoriz",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Hakari882",
                            winner_score:3,
                            loser_name:"Hinotoriz",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "BetaTester881",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Hakari882",
                            winner_score:3,
                            loser_name:"BetaTester881",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Serene Smile",
            elo: 1478.502088623368,
            region: "NA",
            slug: "user/3b3752be",
            confidence: 27,
            position: 68,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Serene Smile",
            winner_score:3,
            loser_name:"Sonikun",
            loser_score:2
        },

        
        {
            winner_name:"Serene Smile",
            winner_score:3,
            loser_name:"E2DEKU",
            loser_score:2
        },

        
        {
            winner_name:"Serene Smile",
            winner_score:3,
            loser_name:"E2DEKU",
            loser_score:1
        },

        
        {
            winner_name:"Serene Smile",
            winner_score:3,
            loser_name:"E2DEKU",
            loser_score:2
        },

        
        {
            winner_name:"Serene Smile",
            winner_score:3,
            loser_name:"NepGear",
            loser_score:0
        },

        
        {
            winner_name:"Serene Smile",
            winner_score:3,
            loser_name:"BUMBACHUNGA",
            loser_score:0
        },

        
        {
            winner_name:"Serene Smile",
            winner_score:3,
            loser_name:"bweans",
            loser_score:2
        },

        
        {
            winner_name:"Serene Smile",
            winner_score:3,
            loser_name:"Sturmfresser",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Sonikun",
            rival_wins: 1,
            rival_losses:4,
            recent_sets: [
                
                    {
                        loser_name:"Serene Smile",
                        loser_score:3,
                        winner_name:"Sonikun",
                        winner_score:0
                    },
            
                    
                    {
                        loser_name:"Serene Smile",
                        loser_score:3,
                        winner_name:"Sonikun",
                        winner_score:0
                    },
            
                    
                    {
                        loser_name:"Serene Smile",
                        loser_score:3,
                        winner_name:"Sonikun",
                        winner_score:0
                    },
            
                    
            ]
            },

            
            {
            rival_name: "bweans",
            rival_wins: 5,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Serene Smile",
                            winner_score:3,
                            loser_name:"bweans",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Serene Smile",
                            winner_score:3,
                            loser_name:"bweans",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Serene Smile",
                            winner_score:3,
                            loser_name:"bweans",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "NuclearTaco2042",
            elo: 1470.0650104919168,
            region: "NA",
            slug: "user/fb0eb1bf",
            confidence: 8,
            position: 69,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"NuclearTaco2042",
            winner_score:3,
            loser_name:"YOGAMEWIZARD",
            loser_score:1
        },

        
        {
            winner_name:"NuclearTaco2042",
            winner_score:3,
            loser_name:"DGF",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "YOGAMEWIZARD",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"NuclearTaco2042",
                            winner_score:3,
                            loser_name:"YOGAMEWIZARD",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"NuclearTaco2042",
                            winner_score:3,
                            loser_name:"YOGAMEWIZARD",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "GEN D",
            elo: 1469.0033723941658,
            region: "NA",
            slug: "user/c913b1b3",
            confidence: 12,
            position: 70,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"GEN D",
            winner_score:3,
            loser_name:"Snackcakes",
            loser_score:0
        },

        
        {
            winner_name:"GEN D",
            winner_score:3,
            loser_name:"Hero M#",
            loser_score:0
        },

        
        {
            winner_name:"GEN D",
            winner_score:3,
            loser_name:"Matau32",
            loser_score:0
        },

        
        {
            winner_name:"GEN D",
            winner_score:3,
            loser_name:"Zamurai Cris",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Matau32",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"GEN D",
                            winner_score:3,
                            loser_name:"Matau32",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"GEN D",
                            winner_score:3,
                            loser_name:"Matau32",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Snackcakes",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"GEN D",
                            winner_score:3,
                            loser_name:"Snackcakes",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"GEN D",
                            winner_score:3,
                            loser_name:"Snackcakes",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Nago",
            elo: 1462.1208906802133,
            region: "NA",
            slug: "user/c2f3dbb5",
            confidence: 12,
            position: 71,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Nago",
            winner_score:3,
            loser_name:"Xeagas",
            loser_score:2
        },

        
        {
            winner_name:"Nago",
            winner_score:3,
            loser_name:"ghostlymilk13",
            loser_score:0
        },

        
        {
            winner_name:"Nago",
            winner_score:3,
            loser_name:"Scrappy Sensei",
            loser_score:0
        },

        
        {
            winner_name:"Nago",
            winner_score:3,
            loser_name:"Sompursone",
            loser_score:2
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Scrappy Sensei",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Nago",
                            winner_score:3,
                            loser_name:"Scrappy Sensei",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Nago",
                            winner_score:3,
                            loser_name:"Scrappy Sensei",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Sompursone",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Nago",
                            winner_score:3,
                            loser_name:"Sompursone",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Nago",
                            winner_score:3,
                            loser_name:"Sompursone",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "alanae",
            elo: 1460.612822586747,
            region: "EU",
            slug: "user/1a64177b",
            confidence: 6,
            position: 72,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"alanae",
            winner_score:3,
            loser_name:"Alireza",
            loser_score:1
        },

        
        {
            winner_name:"alanae",
            winner_score:3,
            loser_name:"ColdMill",
            loser_score:0
        },

        
        {
            winner_name:"alanae",
            winner_score:3,
            loser_name:"Zerochel",
            loser_score:2
        },

        
        {
            winner_name:"alanae",
            winner_score:3,
            loser_name:"Zerochel",
            loser_score:1
        },

        
        {
            winner_name:"alanae",
            winner_score:3,
            loser_name:"EleosStar",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Zerochel",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"alanae",
                            winner_score:3,
                            loser_name:"Zerochel",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"alanae",
                            winner_score:3,
                            loser_name:"Zerochel",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Alireza",
            rival_wins: 1,
            rival_losses:1,
            recent_sets: [
                
                        {
                            winner_name:"alanae",
                            winner_score:3,
                            loser_name:"Alireza",
                            loser_score:1
                        },
                
                        
                    {
                        loser_name:"alanae",
                        loser_score:3,
                        winner_name:"Alireza",
                        winner_score:2
                    },
            
                    
            ]
            },

            
            {
            rival_name: "EleosStar",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"alanae",
                            winner_score:3,
                            loser_name:"EleosStar",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Lukiro",
            elo: 1452.2656341273737,
            region: "NA",
            slug: "user/537b5669",
            confidence: 5,
            position: 73,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Lukiro",
            winner_score:3,
            loser_name:"hyperHICO",
            loser_score:0
        },

        
        {
            winner_name:"Lukiro",
            winner_score:3,
            loser_name:"Thejimmy246",
            loser_score:1
        },

        
        {
            winner_name:"Lukiro",
            winner_score:3,
            loser_name:"Thejimmy246",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Thejimmy246",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Lukiro",
                            winner_score:3,
                            loser_name:"Thejimmy246",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Lukiro",
                            winner_score:3,
                            loser_name:"Thejimmy246",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Ronan Healy",
            elo: 1451.0249440500174,
            region: "NA",
            slug: "user/c8cdfd3a",
            confidence: 10,
            position: 74,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Ronan Healy",
            winner_score:3,
            loser_name:"Yui",
            loser_score:1
        },

        
        {
            winner_name:"Ronan Healy",
            winner_score:3,
            loser_name:"Laspanditas",
            loser_score:0
        },

        
        {
            winner_name:"Ronan Healy",
            winner_score:3,
            loser_name:"Goji",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Yui",
            rival_wins: 2,
            rival_losses:2,
            recent_sets: [
                
                        {
                            winner_name:"Ronan Healy",
                            winner_score:3,
                            loser_name:"Yui",
                            loser_score:1
                        },
                
                        
                    {
                        loser_name:"Ronan Healy",
                        loser_score:3,
                        winner_name:"Yui",
                        winner_score:1
                    },
            
                    
                        {
                            winner_name:"Ronan Healy",
                            winner_score:3,
                            loser_name:"Yui",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Laspanditas",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Ronan Healy",
                            winner_score:3,
                            loser_name:"Laspanditas",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Ronan Healy",
                            winner_score:3,
                            loser_name:"Laspanditas",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "BrazenWhiteRose",
            elo: 1448.8881589436808,
            region: "UNK",
            slug: "user/765c53cc",
            confidence: 5,
            position: 75,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"BrazenWhiteRose",
            winner_score:3,
            loser_name:"BXR",
            loser_score:0
        },

        
        {
            winner_name:"BrazenWhiteRose",
            winner_score:3,
            loser_name:"Jay314",
            loser_score:0
        },

        
        {
            winner_name:"BrazenWhiteRose",
            winner_score:3,
            loser_name:"jak_d_ripr",
            loser_score:2
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Jay314",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"BrazenWhiteRose",
                            winner_score:3,
                            loser_name:"Jay314",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Dr.Ragnarok",
            elo: 1447.3415616094942,
            region: "NA",
            slug: "user/e62334f2",
            confidence: 9,
            position: 76,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Dr.Ragnarok",
            winner_score:3,
            loser_name:"Exil",
            loser_score:2
        },

        
        {
            winner_name:"Dr.Ragnarok",
            winner_score:3,
            loser_name:"Exil",
            loser_score:0
        },

        
        {
            winner_name:"Dr.Ragnarok",
            winner_score:3,
            loser_name:"Forgoten",
            loser_score:0
        },

        
        {
            winner_name:"Dr.Ragnarok",
            winner_score:3,
            loser_name:"GoetiaGC",
            loser_score:0
        },

        
        {
            winner_name:"Dr.Ragnarok",
            winner_score:3,
            loser_name:"AlexNomas",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Exil",
            rival_wins: 2,
            rival_losses:1,
            recent_sets: [
                
                    {
                        loser_name:"Dr.Ragnarok",
                        loser_score:3,
                        winner_name:"Exil",
                        winner_score:2
                    },
            
                    
                        {
                            winner_name:"Dr.Ragnarok",
                            winner_score:3,
                            loser_name:"Exil",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Dr.Ragnarok",
                            winner_score:3,
                            loser_name:"Exil",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "GoetiaGC",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Dr.Ragnarok",
                            winner_score:3,
                            loser_name:"GoetiaGC",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Ehuefaef",
            elo: 1437.9293214766763,
            region: "NA",
            slug: "user/e59d420a",
            confidence: 2,
            position: 77,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Ehuefaef",
            winner_score:3,
            loser_name:"BananaFrosty",
            loser_score:0
        },

        
        {
            winner_name:"Ehuefaef",
            winner_score:3,
            loser_name:"Test",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "BananaFrosty",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Ehuefaef",
                            winner_score:3,
                            loser_name:"BananaFrosty",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Test",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Ehuefaef",
                            winner_score:3,
                            loser_name:"Test",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Raoden",
            elo: 1435.7515966272738,
            region: "OCE",
            slug: "user/6d13f391",
            confidence: 9,
            position: 78,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Raoden",
            winner_score:3,
            loser_name:"L'Winner",
            loser_score:1
        },

        
        {
            winner_name:"Raoden",
            winner_score:3,
            loser_name:"Ranga",
            loser_score:0
        },

        
        {
            winner_name:"Raoden",
            winner_score:3,
            loser_name:"Garuga",
            loser_score:2
        },

        
        {
            winner_name:"Raoden",
            winner_score:3,
            loser_name:"Seventh Child",
            loser_score:0
        },

        
        {
            winner_name:"Raoden",
            winner_score:3,
            loser_name:"Eccentric_Thistle",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "L'Winner",
            rival_wins: 1,
            rival_losses:1,
            recent_sets: [
                
                    {
                        loser_name:"Raoden",
                        loser_score:3,
                        winner_name:"L'Winner",
                        winner_score:2
                    },
            
                    
                        {
                            winner_name:"Raoden",
                            winner_score:3,
                            loser_name:"L'Winner",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Eccentric_Thistle",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Raoden",
                            winner_score:3,
                            loser_name:"Eccentric_Thistle",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Valcan",
            elo: 1434.5397587536868,
            region: "ASIA",
            slug: "user/7ac74f62",
            confidence: 4,
            position: 79,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Valcan",
            winner_score:3,
            loser_name:"Hinotoriz",
            loser_score:1
        },

        
        {
            winner_name:"Valcan",
            winner_score:3,
            loser_name:"MMDK",
            loser_score:2
        },

        
        {
            winner_name:"Valcan",
            winner_score:3,
            loser_name:"A-Rew",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Hinotoriz",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Valcan",
                            winner_score:3,
                            loser_name:"Hinotoriz",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "A-Rew",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Valcan",
                            winner_score:3,
                            loser_name:"A-Rew",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Quelo_MG",
            elo: 1430.4332659950733,
            region: "EU",
            slug: "user/0aaca2b7",
            confidence: 10,
            position: 80,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Quelo_MG",
            winner_score:3,
            loser_name:"jx",
            loser_score:1
        },

        
        {
            winner_name:"Quelo_MG",
            winner_score:3,
            loser_name:"Ragna",
            loser_score:0
        },

        
        {
            winner_name:"Quelo_MG",
            winner_score:3,
            loser_name:"SleepyheadDX",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "SleepyheadDX",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Quelo_MG",
                            winner_score:3,
                            loser_name:"SleepyheadDX",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Quelo_MG",
                            winner_score:3,
                            loser_name:"SleepyheadDX",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "jx",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Quelo_MG",
                            winner_score:3,
                            loser_name:"jx",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Quelo_MG",
                            winner_score:3,
                            loser_name:"jx",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "MrEater",
            elo: 1430.211587922655,
            region: "NA",
            slug: "user/bb80314f",
            confidence: 6,
            position: 81,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"MrEater",
            winner_score:3,
            loser_name:"Monkey :)",
            loser_score:2
        },

        
        {
            winner_name:"MrEater",
            winner_score:3,
            loser_name:"Wool",
            loser_score:2
        },

        
        {
            winner_name:"MrEater",
            winner_score:3,
            loser_name:"pdhewitt",
            loser_score:0
        },

        
        {
            winner_name:"MrEater",
            winner_score:3,
            loser_name:"Greatmario64",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Monkey :)",
            rival_wins: 1,
            rival_losses:2,
            recent_sets: [
                
                    {
                        loser_name:"MrEater",
                        loser_score:3,
                        winner_name:"Monkey :)",
                        winner_score:0
                    },
            
                    
                        {
                            winner_name:"MrEater",
                            winner_score:3,
                            loser_name:"Monkey :)",
                            loser_score:2
                        },
                
                        
                    {
                        loser_name:"MrEater",
                        loser_score:3,
                        winner_name:"Monkey :)",
                        winner_score:1
                    },
            
                    
            ]
            },

            
            {
            rival_name: "Wool",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"MrEater",
                            winner_score:3,
                            loser_name:"Wool",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Greatmario64",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"MrEater",
                            winner_score:3,
                            loser_name:"Greatmario64",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Cram",
            elo: 1428.8365229043636,
            region: "EU",
            slug: "user/984ce173",
            confidence: 12,
            position: 82,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Cram",
            winner_score:3,
            loser_name:"Quelo_MG",
            loser_score:1
        },

        
        {
            winner_name:"Cram",
            winner_score:3,
            loser_name:"Noctowlite 13",
            loser_score:1
        },

        
        {
            winner_name:"Cram",
            winner_score:3,
            loser_name:"Noctowlite 13",
            loser_score:1
        },

        
        {
            winner_name:"Cram",
            winner_score:3,
            loser_name:"Artoria Nobunaga",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Noctowlite 13",
            rival_wins: 3,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Cram",
                            winner_score:3,
                            loser_name:"Noctowlite 13",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Cram",
                            winner_score:3,
                            loser_name:"Noctowlite 13",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Cram",
                            winner_score:3,
                            loser_name:"Noctowlite 13",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Exil",
            elo: 1427.0823665191226,
            region: "NA",
            slug: "user/d70185c5",
            confidence: 12,
            position: 83,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Exil",
            winner_score:3,
            loser_name:"Dr.Ragnarok",
            loser_score:2
        },

        
        {
            winner_name:"Exil",
            winner_score:3,
            loser_name:"Dave (UNPOSSIBLE)",
            loser_score:2
        },

        
        {
            winner_name:"Exil",
            winner_score:3,
            loser_name:"Forgoten",
            loser_score:0
        },

        
        {
            winner_name:"Exil",
            winner_score:3,
            loser_name:"Forgoten",
            loser_score:0
        },

        
        {
            winner_name:"Exil",
            winner_score:3,
            loser_name:"Arvald",
            loser_score:0
        },

        
        {
            winner_name:"Exil",
            winner_score:3,
            loser_name:"GoetiaGC",
            loser_score:0
        },

        
        {
            winner_name:"Exil",
            winner_score:3,
            loser_name:"GoetiaGC",
            loser_score:0
        },

        
        {
            winner_name:"Exil",
            winner_score:3,
            loser_name:"Garumb",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Dr.Ragnarok",
            rival_wins: 1,
            rival_losses:2,
            recent_sets: [
                
                        {
                            winner_name:"Exil",
                            winner_score:3,
                            loser_name:"Dr.Ragnarok",
                            loser_score:2
                        },
                
                        
                    {
                        loser_name:"Exil",
                        loser_score:3,
                        winner_name:"Dr.Ragnarok",
                        winner_score:2
                    },
            
                    
                    {
                        loser_name:"Exil",
                        loser_score:3,
                        winner_name:"Dr.Ragnarok",
                        winner_score:0
                    },
            
                    
            ]
            },

            
            {
            rival_name: "Forgoten",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Exil",
                            winner_score:3,
                            loser_name:"Forgoten",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Exil",
                            winner_score:3,
                            loser_name:"Forgoten",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Ceasar little",
            elo: 1425.088147966251,
            region: "NA",
            slug: "user/1d706489",
            confidence: 4,
            position: 84,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Ceasar little",
            winner_score:3,
            loser_name:"Kitasan Black",
            loser_score:2
        },

        
        {
            winner_name:"Ceasar little",
            winner_score:3,
            loser_name:"FGCConex",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Kitasan Black",
            rival_wins: 1,
            rival_losses:1,
            recent_sets: [
                
                    {
                        loser_name:"Ceasar little",
                        loser_score:3,
                        winner_name:"Kitasan Black",
                        winner_score:0
                    },
            
                    
                        {
                            winner_name:"Ceasar little",
                            winner_score:3,
                            loser_name:"Kitasan Black",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "FGCConex",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Ceasar little",
                            winner_score:3,
                            loser_name:"FGCConex",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "izank11",
            elo: 1424.6930507766244,
            region: "EU",
            slug: "user/21a74f03",
            confidence: 15,
            position: 85,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"izank11",
            winner_score:3,
            loser_name:"Quelo_MG",
            loser_score:0
        },

        
        {
            winner_name:"izank11",
            winner_score:3,
            loser_name:"Cram",
            loser_score:1
        },

        
        {
            winner_name:"izank11",
            winner_score:3,
            loser_name:"Cram",
            loser_score:1
        },

        
        {
            winner_name:"izank11",
            winner_score:3,
            loser_name:"ColdMill",
            loser_score:2
        },

        
        {
            winner_name:"izank11",
            winner_score:3,
            loser_name:"Donpi",
            loser_score:0
        },

        
        {
            winner_name:"izank11",
            winner_score:3,
            loser_name:"V.S.ShangaiAliceUwUOwO",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Cram",
            rival_wins: 3,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"izank11",
                            winner_score:3,
                            loser_name:"Cram",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"izank11",
                            winner_score:3,
                            loser_name:"Cram",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"izank11",
                            winner_score:3,
                            loser_name:"Cram",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Quelo_MG",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"izank11",
                            winner_score:3,
                            loser_name:"Quelo_MG",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"izank11",
                            winner_score:3,
                            loser_name:"Quelo_MG",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Edgelord44",
            elo: 1421.8836519950398,
            region: "NA",
            slug: "user/855d114b",
            confidence: 8,
            position: 86,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Edgelord44",
            winner_score:3,
            loser_name:"Akihisa Sendo",
            loser_score:1
        },

        
        {
            winner_name:"Edgelord44",
            winner_score:3,
            loser_name:"Mallaclaqclaq123",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Mallaclaqclaq123",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Edgelord44",
                            winner_score:3,
                            loser_name:"Mallaclaqclaq123",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Edgelord44",
                            winner_score:3,
                            loser_name:"Mallaclaqclaq123",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Akihisa Sendo",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Edgelord44",
                            winner_score:3,
                            loser_name:"Akihisa Sendo",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Edgelord44",
                            winner_score:3,
                            loser_name:"Akihisa Sendo",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Pssych",
            elo: 1415.5888850428878,
            region: "NA",
            slug: "user/d59b53aa",
            confidence: 5,
            position: 87,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Pssych",
            winner_score:3,
            loser_name:"Moorcas",
            loser_score:2
        },

        
        {
            winner_name:"Pssych",
            winner_score:3,
            loser_name:"Moorcas",
            loser_score:0
        },

        
        {
            winner_name:"Pssych",
            winner_score:3,
            loser_name:"Glimbo the Gnome",
            loser_score:0
        },

        
        {
            winner_name:"Pssych",
            winner_score:3,
            loser_name:"The Esquire",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Moorcas",
            rival_wins: 2,
            rival_losses:1,
            recent_sets: [
                
                        {
                            winner_name:"Pssych",
                            winner_score:3,
                            loser_name:"Moorcas",
                            loser_score:2
                        },
                
                        
                    {
                        loser_name:"Pssych",
                        loser_score:3,
                        winner_name:"Moorcas",
                        winner_score:1
                    },
            
                    
                        {
                            winner_name:"Pssych",
                            winner_score:3,
                            loser_name:"Moorcas",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Glimbo the Gnome",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Pssych",
                            winner_score:3,
                            loser_name:"Glimbo the Gnome",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "The Esquire",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Pssych",
                            winner_score:3,
                            loser_name:"The Esquire",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "UpgradetheThing",
            elo: 1415.2907277277582,
            region: "NA",
            slug: "user/5f5ba9a4",
            confidence: 5,
            position: 88,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"UpgradetheThing",
            winner_score:3,
            loser_name:"Drewtwo",
            loser_score:2
        },

        
        {
            winner_name:"UpgradetheThing",
            winner_score:3,
            loser_name:"Drewtwo",
            loser_score:1
        },

        
        {
            winner_name:"UpgradetheThing",
            winner_score:3,
            loser_name:"HyperDarkAwesome",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Drewtwo",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"UpgradetheThing",
                            winner_score:3,
                            loser_name:"Drewtwo",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"UpgradetheThing",
                            winner_score:3,
                            loser_name:"Drewtwo",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "HyperDarkAwesome",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"UpgradetheThing",
                            winner_score:3,
                            loser_name:"HyperDarkAwesome",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Karlaaaa",
            elo: 1399.7338825469265,
            region: "EU",
            slug: "user/7eb3b2b2",
            confidence: 5,
            position: 89,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Karlaaaa",
            winner_score:3,
            loser_name:"WhitefangRex",
            loser_score:2
        },

        
        {
            winner_name:"Karlaaaa",
            winner_score:3,
            loser_name:"lisk",
            loser_score:0
        },

        
        {
            winner_name:"Karlaaaa",
            winner_score:3,
            loser_name:"Poogen",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "WhitefangRex",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Karlaaaa",
                            winner_score:3,
                            loser_name:"WhitefangRex",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Poogen",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Karlaaaa",
                            winner_score:3,
                            loser_name:"Poogen",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Yat0ro",
            elo: 1399.3963119585553,
            region: "ASIA",
            slug: "user/7c8a7f9a",
            confidence: 13,
            position: 90,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Yat0ro",
            winner_score:3,
            loser_name:"Jay314",
            loser_score:0
        },

        
        {
            winner_name:"Yat0ro",
            winner_score:3,
            loser_name:"Elitebabar25",
            loser_score:1
        },

        
        {
            winner_name:"Yat0ro",
            winner_score:3,
            loser_name:"Dr.Naomi's Nice Naturals",
            loser_score:0
        },

        
        {
            winner_name:"Yat0ro",
            winner_score:3,
            loser_name:"FGCConex",
            loser_score:0
        },

        
        {
            winner_name:"Yat0ro",
            winner_score:3,
            loser_name:"Tron_ultimate_XX",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Dr.Naomi's Nice Naturals",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Yat0ro",
                            winner_score:3,
                            loser_name:"Dr.Naomi's Nice Naturals",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Yat0ro",
                            winner_score:3,
                            loser_name:"Dr.Naomi's Nice Naturals",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Elitebabar25",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Yat0ro",
                            winner_score:3,
                            loser_name:"Elitebabar25",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Yat0ro",
                            winner_score:3,
                            loser_name:"Elitebabar25",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Fish Liquor",
            elo: 1398.302825310142,
            region: "NA",
            slug: "user/660ad9c1",
            confidence: 40,
            position: 91,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Fish Liquor",
            winner_score:3,
            loser_name:"jadestar63",
            loser_score:0
        },

        
        {
            winner_name:"Fish Liquor",
            winner_score:3,
            loser_name:"NepGear",
            loser_score:1
        },

        
        {
            winner_name:"Fish Liquor",
            winner_score:3,
            loser_name:"Shyoshiguy",
            loser_score:1
        },

        
        {
            winner_name:"Fish Liquor",
            winner_score:3,
            loser_name:"Jay314",
            loser_score:0
        },

        
        {
            winner_name:"Fish Liquor",
            winner_score:3,
            loser_name:"EinAblaze",
            loser_score:1
        },

        
        {
            winner_name:"Fish Liquor",
            winner_score:3,
            loser_name:"Chicken Fish",
            loser_score:2
        },

        
        {
            winner_name:"Fish Liquor",
            winner_score:3,
            loser_name:"Chicken Fish",
            loser_score:0
        },

        
        {
            winner_name:"Fish Liquor",
            winner_score:3,
            loser_name:"Cheerustre",
            loser_score:1
        },

        
        {
            winner_name:"Fish Liquor",
            winner_score:3,
            loser_name:"Forgoten",
            loser_score:0
        },

        
        {
            winner_name:"Fish Liquor",
            winner_score:3,
            loser_name:"Forgoten",
            loser_score:1
        },

        
        {
            winner_name:"Fish Liquor",
            winner_score:3,
            loser_name:"Zarlet",
            loser_score:0
        },

        
        {
            winner_name:"Fish Liquor",
            winner_score:3,
            loser_name:"Zarlet",
            loser_score:1
        },

        
        {
            winner_name:"Fish Liquor",
            winner_score:3,
            loser_name:"Zarlet",
            loser_score:1
        },

        
        {
            winner_name:"Fish Liquor",
            winner_score:3,
            loser_name:"TvError",
            loser_score:0
        },

        
        {
            winner_name:"Fish Liquor",
            winner_score:3,
            loser_name:"jak_d_ripr",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Forgoten",
            rival_wins: 3,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Fish Liquor",
                            winner_score:3,
                            loser_name:"Forgoten",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Fish Liquor",
                            winner_score:3,
                            loser_name:"Forgoten",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Fish Liquor",
                            winner_score:3,
                            loser_name:"Forgoten",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Zarlet",
            rival_wins: 3,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Fish Liquor",
                            winner_score:3,
                            loser_name:"Zarlet",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Fish Liquor",
                            winner_score:3,
                            loser_name:"Zarlet",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Fish Liquor",
                            winner_score:3,
                            loser_name:"Zarlet",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Weeb-King",
            elo: 1397.523731045625,
            region: "NA",
            slug: "user/b3e0db36",
            confidence: 10,
            position: 92,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Weeb-King",
            winner_score:3,
            loser_name:"Wool",
            loser_score:0
        },

        
        {
            winner_name:"Weeb-King",
            winner_score:3,
            loser_name:"Nirvana",
            loser_score:1
        },

        
        {
            winner_name:"Weeb-King",
            winner_score:3,
            loser_name:"Speeze",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Speeze",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Weeb-King",
                            winner_score:3,
                            loser_name:"Speeze",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Weeb-King",
                            winner_score:3,
                            loser_name:"Speeze",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Nirvana",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Weeb-King",
                            winner_score:3,
                            loser_name:"Nirvana",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Weeb-King",
                            winner_score:3,
                            loser_name:"Nirvana",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "NepGear",
            elo: 1396.3530811070832,
            region: "NA",
            slug: "user/8ba5a69e",
            confidence: 12,
            position: 93,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"NepGear",
            winner_score:3,
            loser_name:"bweans",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "bweans",
            rival_wins: 5,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"NepGear",
                            winner_score:3,
                            loser_name:"bweans",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"NepGear",
                            winner_score:3,
                            loser_name:"bweans",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"NepGear",
                            winner_score:3,
                            loser_name:"bweans",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "PMXHOMIE",
            elo: 1395.060216579256,
            region: "NA",
            slug: "user/98004a72",
            confidence: 5,
            position: 94,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"PMXHOMIE",
            winner_score:3,
            loser_name:"Muerto",
            loser_score:1
        },

        
        {
            winner_name:"PMXHOMIE",
            winner_score:3,
            loser_name:"Babel",
            loser_score:0
        },

        
        {
            winner_name:"PMXHOMIE",
            winner_score:3,
            loser_name:"MH Rox",
            loser_score:2
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Muerto",
            rival_wins: 1,
            rival_losses:1,
            recent_sets: [
                
                    {
                        loser_name:"PMXHOMIE",
                        loser_score:3,
                        winner_name:"Muerto",
                        winner_score:1
                    },
            
                    
                        {
                            winner_name:"PMXHOMIE",
                            winner_score:3,
                            loser_name:"Muerto",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "MH Rox",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"PMXHOMIE",
                            winner_score:3,
                            loser_name:"MH Rox",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Muerto",
            elo: 1389.8220051165347,
            region: "NA",
            slug: "user/4cbbd678",
            confidence: 6,
            position: 95,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Muerto",
            winner_score:3,
            loser_name:"Lukiro",
            loser_score:1
        },

        
        {
            winner_name:"Muerto",
            winner_score:3,
            loser_name:"PMXHOMIE",
            loser_score:1
        },

        
        {
            winner_name:"Muerto",
            winner_score:3,
            loser_name:"hyperHICO",
            loser_score:0
        },

        
        {
            winner_name:"Muerto",
            winner_score:3,
            loser_name:"Azor DC",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "PMXHOMIE",
            rival_wins: 1,
            rival_losses:1,
            recent_sets: [
                
                        {
                            winner_name:"Muerto",
                            winner_score:3,
                            loser_name:"PMXHOMIE",
                            loser_score:1
                        },
                
                        
                    {
                        loser_name:"Muerto",
                        loser_score:3,
                        winner_name:"PMXHOMIE",
                        winner_score:1
                    },
            
                    
            ]
            },

            
            {
            rival_name: "Lukiro",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Muerto",
                            winner_score:3,
                            loser_name:"Lukiro",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Shyoshiguy",
            elo: 1387.9096565635582,
            region: "EU",
            slug: "user/53532547",
            confidence: 17,
            position: 96,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Shyoshiguy",
            winner_score:3,
            loser_name:"BXR",
            loser_score:0
        },

        
        {
            winner_name:"Shyoshiguy",
            winner_score:3,
            loser_name:"Lavender",
            loser_score:2
        },

        
        {
            winner_name:"Shyoshiguy",
            winner_score:3,
            loser_name:"Lavender",
            loser_score:2
        },

        
        {
            winner_name:"Shyoshiguy",
            winner_score:3,
            loser_name:"Swag and Watch",
            loser_score:1
        },

        
        {
            winner_name:"Shyoshiguy",
            winner_score:3,
            loser_name:"Primecore28",
            loser_score:0
        },

        
        {
            winner_name:"Shyoshiguy",
            winner_score:3,
            loser_name:"melody?",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Lavender",
            rival_wins: 3,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Shyoshiguy",
                            winner_score:3,
                            loser_name:"Lavender",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Shyoshiguy",
                            winner_score:3,
                            loser_name:"Lavender",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Shyoshiguy",
                            winner_score:3,
                            loser_name:"Lavender",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Swag and Watch",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Shyoshiguy",
                            winner_score:3,
                            loser_name:"Swag and Watch",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Shyoshiguy",
                            winner_score:3,
                            loser_name:"Swag and Watch",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Noctowlite 13",
            elo: 1384.3762626823732,
            region: "EU",
            slug: "user/a672a454",
            confidence: 10,
            position: 97,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Noctowlite 13",
            winner_score:3,
            loser_name:"JinougaHunter",
            loser_score:1
        },

        
        {
            winner_name:"Noctowlite 13",
            winner_score:3,
            loser_name:"Ragna",
            loser_score:2
        },

        
        {
            winner_name:"Noctowlite 13",
            winner_score:3,
            loser_name:"SleepyheadDX",
            loser_score:0
        },

        
        {
            winner_name:"Noctowlite 13",
            winner_score:3,
            loser_name:"Donpi",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Ragna",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Noctowlite 13",
                            winner_score:3,
                            loser_name:"Ragna",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Noctowlite 13",
                            winner_score:3,
                            loser_name:"Ragna",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "JinougaHunter",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Noctowlite 13",
                            winner_score:3,
                            loser_name:"JinougaHunter",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Noctowlite 13",
                            winner_score:3,
                            loser_name:"JinougaHunter",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Moorcas",
            elo: 1383.5411299053444,
            region: "NA",
            slug: "user/a5a1315a",
            confidence: 8,
            position: 98,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Moorcas",
            winner_score:3,
            loser_name:"Pssych",
            loser_score:1
        },

        
        {
            winner_name:"Moorcas",
            winner_score:3,
            loser_name:"Authentic Matcha Drink",
            loser_score:2
        },

        
        {
            winner_name:"Moorcas",
            winner_score:3,
            loser_name:"Authentic Matcha Drink",
            loser_score:0
        },

        
        {
            winner_name:"Moorcas",
            winner_score:3,
            loser_name:"Carrie",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Pssych",
            rival_wins: 1,
            rival_losses:2,
            recent_sets: [
                
                    {
                        loser_name:"Moorcas",
                        loser_score:3,
                        winner_name:"Pssych",
                        winner_score:2
                    },
            
                    
                        {
                            winner_name:"Moorcas",
                            winner_score:3,
                            loser_name:"Pssych",
                            loser_score:1
                        },
                
                        
                    {
                        loser_name:"Moorcas",
                        loser_score:3,
                        winner_name:"Pssych",
                        winner_score:0
                    },
            
                    
            ]
            },

            
            {
            rival_name: "Authentic Matcha Drink",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Moorcas",
                            winner_score:3,
                            loser_name:"Authentic Matcha Drink",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Moorcas",
                            winner_score:3,
                            loser_name:"Authentic Matcha Drink",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Will Power",
            elo: 1379.901293435641,
            region: "NA",
            slug: "user/7107641c",
            confidence: 4,
            position: 99,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Will Power",
            winner_score:3,
            loser_name:"MobiusRaven",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "MobiusRaven",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Will Power",
                            winner_score:3,
                            loser_name:"MobiusRaven",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Will Power",
                            winner_score:3,
                            loser_name:"MobiusRaven",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "WhitefangRex",
            elo: 1378.851340632659,
            region: "EU",
            slug: "user/9d7e0975",
            confidence: 6,
            position: 100,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"WhitefangRex",
            winner_score:3,
            loser_name:"AAAA",
            loser_score:2
        },

        
        {
            winner_name:"WhitefangRex",
            winner_score:3,
            loser_name:"Into the wormhole,",
            loser_score:0
        },

        
        {
            winner_name:"WhitefangRex",
            winner_score:3,
            loser_name:"Poogen",
            loser_score:1
        },

        
        {
            winner_name:"WhitefangRex",
            winner_score:3,
            loser_name:"IdontKnowMyName",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "AAAA",
            rival_wins: 1,
            rival_losses:1,
            recent_sets: [
                
                        {
                            winner_name:"WhitefangRex",
                            winner_score:3,
                            loser_name:"AAAA",
                            loser_score:2
                        },
                
                        
                    {
                        loser_name:"WhitefangRex",
                        loser_score:3,
                        winner_name:"AAAA",
                        winner_score:2
                    },
            
                    
            ]
            },

            
            {
            rival_name: "Poogen",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"WhitefangRex",
                            winner_score:3,
                            loser_name:"Poogen",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Xeagas",
            elo: 1374.6344533109057,
            region: "NA",
            slug: "user/07774503",
            confidence: 12,
            position: 101,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Xeagas",
            winner_score:3,
            loser_name:"DreemWyvern",
            loser_score:1
        },

        
        {
            winner_name:"Xeagas",
            winner_score:3,
            loser_name:"amberrr",
            loser_score:0
        },

        
        {
            winner_name:"Xeagas",
            winner_score:3,
            loser_name:"Lucy the Lamia",
            loser_score:1
        },

        
        {
            winner_name:"Xeagas",
            winner_score:3,
            loser_name:"Zachary Lacy",
            loser_score:0
        },

        
        {
            winner_name:"Xeagas",
            winner_score:3,
            loser_name:"CocoJudgesYou",
            loser_score:1
        },

        
        {
            winner_name:"Xeagas",
            winner_score:3,
            loser_name:"Scrappy Sensei",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "DreemWyvern",
            rival_wins: 1,
            rival_losses:2,
            recent_sets: [
                
                    {
                        loser_name:"Xeagas",
                        loser_score:3,
                        winner_name:"DreemWyvern",
                        winner_score:2
                    },
            
                    
                    {
                        loser_name:"Xeagas",
                        loser_score:3,
                        winner_name:"DreemWyvern",
                        winner_score:2
                    },
            
                    
                        {
                            winner_name:"Xeagas",
                            winner_score:3,
                            loser_name:"DreemWyvern",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "E30",
            elo: 1373.7168866640866,
            region: "NA",
            slug: "user/17970918",
            confidence: 4,
            position: 102,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"E30",
            winner_score:3,
            loser_name:"Jay314",
            loser_score:0
        },

        
        {
            winner_name:"E30",
            winner_score:3,
            loser_name:"Sturmfresser",
            loser_score:2
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Sturmfresser",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"E30",
                            winner_score:3,
                            loser_name:"Sturmfresser",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Jay314",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"E30",
                            winner_score:3,
                            loser_name:"Jay314",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "jx",
            elo: 1372.216863282038,
            region: "EU",
            slug: "user/dac7a670",
            confidence: 6,
            position: 103,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"jx",
            winner_score:3,
            loser_name:"AMSE",
            loser_score:0
        },

        
        {
            winner_name:"jx",
            winner_score:3,
            loser_name:"sanrihoe",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "AMSE",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"jx",
                            winner_score:3,
                            loser_name:"AMSE",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"jx",
                            winner_score:3,
                            loser_name:"AMSE",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "sanrihoe",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"jx",
                            winner_score:3,
                            loser_name:"sanrihoe",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"jx",
                            winner_score:3,
                            loser_name:"sanrihoe",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Mcintosh2002",
            elo: 1371.1876171654947,
            region: "NA",
            slug: "user/446391b4",
            confidence: 9,
            position: 104,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Mcintosh2002",
            winner_score:3,
            loser_name:"Chicken Fish",
            loser_score:0
        },

        
        {
            winner_name:"Mcintosh2002",
            winner_score:3,
            loser_name:"JrJam",
            loser_score:2
        },

        
        {
            winner_name:"Mcintosh2002",
            winner_score:3,
            loser_name:"Yexrobd",
            loser_score:0
        },

        
        {
            winner_name:"Mcintosh2002",
            winner_score:3,
            loser_name:"Tron_ultimate_XX",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Yexrobd",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Mcintosh2002",
                            winner_score:3,
                            loser_name:"Yexrobd",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Mcintosh2002",
                            winner_score:3,
                            loser_name:"Yexrobd",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Lavender",
            elo: 1369.690345995838,
            region: "UNK",
            slug: "user/96ab06a3",
            confidence: 24,
            position: 105,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Lavender",
            winner_score:3,
            loser_name:"Zrrkon",
            loser_score:2
        },

        
        {
            winner_name:"Lavender",
            winner_score:3,
            loser_name:"Fish Liquor",
            loser_score:1
        },

        
        {
            winner_name:"Lavender",
            winner_score:3,
            loser_name:"winderling",
            loser_score:2
        },

        
        {
            winner_name:"Lavender",
            winner_score:3,
            loser_name:"Elitebabar25",
            loser_score:0
        },

        
        {
            winner_name:"Lavender",
            winner_score:3,
            loser_name:"Lucy the Lamia",
            loser_score:0
        },

        
        {
            winner_name:"Lavender",
            winner_score:3,
            loser_name:"JrJam",
            loser_score:0
        },

        
        {
            winner_name:"Lavender",
            winner_score:3,
            loser_name:"Cheerustre",
            loser_score:0
        },

        
        {
            winner_name:"Lavender",
            winner_score:3,
            loser_name:"LilSoonerFanInMO",
            loser_score:2
        },

        
        {
            winner_name:"Lavender",
            winner_score:3,
            loser_name:"Forgoten",
            loser_score:0
        },

        
        {
            winner_name:"Lavender",
            winner_score:3,
            loser_name:"Sturmfresser",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "LilSoonerFanInMO",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Lavender",
                            winner_score:3,
                            loser_name:"LilSoonerFanInMO",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Lavender",
                            winner_score:3,
                            loser_name:"LilSoonerFanInMO",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Alireza",
            elo: 1368.2668011892392,
            region: "EU",
            slug: "user/ce632a7f",
            confidence: 4,
            position: 106,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Alireza",
            winner_score:3,
            loser_name:"alanae",
            loser_score:2
        },

        
        {
            winner_name:"Alireza",
            winner_score:3,
            loser_name:"Crisis_Core",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "alanae",
            rival_wins: 1,
            rival_losses:1,
            recent_sets: [
                
                    {
                        loser_name:"Alireza",
                        loser_score:3,
                        winner_name:"alanae",
                        winner_score:1
                    },
            
                    
                        {
                            winner_name:"Alireza",
                            winner_score:3,
                            loser_name:"alanae",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Crisis_Core",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Alireza",
                            winner_score:3,
                            loser_name:"Crisis_Core",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "JinougaHunter",
            elo: 1367.1682890551617,
            region: "EU",
            slug: "user/d36e8af5",
            confidence: 6,
            position: 107,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"JinougaHunter",
            winner_score:3,
            loser_name:"Ingravitto",
            loser_score:0
        },

        
        {
            winner_name:"JinougaHunter",
            winner_score:3,
            loser_name:"ShikaTheRock!",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "ShikaTheRock!",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"JinougaHunter",
                            winner_score:3,
                            loser_name:"ShikaTheRock!",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"JinougaHunter",
                            winner_score:3,
                            loser_name:"ShikaTheRock!",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Ingravitto",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"JinougaHunter",
                            winner_score:3,
                            loser_name:"Ingravitto",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"JinougaHunter",
                            winner_score:3,
                            loser_name:"Ingravitto",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Oguri Cap",
            elo: 1366.8544324312693,
            region: "UNK",
            slug: "user/c7e96de0",
            confidence: 43,
            position: 108,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Oguri Cap",
            winner_score:3,
            loser_name:"Fish Liquor",
            loser_score:0
        },

        
        {
            winner_name:"Oguri Cap",
            winner_score:3,
            loser_name:"BUMBACHUNGA",
            loser_score:2
        },

        
        {
            winner_name:"Oguri Cap",
            winner_score:3,
            loser_name:"FGCConex",
            loser_score:1
        },

        
        {
            winner_name:"Oguri Cap",
            winner_score:3,
            loser_name:"Trickster?",
            loser_score:1
        },

        
        {
            winner_name:"Oguri Cap",
            winner_score:3,
            loser_name:"Sora",
            loser_score:0
        },

        
        {
            winner_name:"Oguri Cap",
            winner_score:3,
            loser_name:"Mehkifan",
            loser_score:0
        },

        
        {
            winner_name:"Oguri Cap",
            winner_score:3,
            loser_name:"Sturmfresser",
            loser_score:0
        },

        
        {
            winner_name:"Oguri Cap",
            winner_score:3,
            loser_name:"Patneko",
            loser_score:1
        },

        
        {
            winner_name:"Oguri Cap",
            winner_score:3,
            loser_name:"XJ-9",
            loser_score:0
        },

        
        {
            winner_name:"Oguri Cap",
            winner_score:3,
            loser_name:"Redlykerozes",
            loser_score:1
        },

        
        {
            winner_name:"Oguri Cap",
            winner_score:3,
            loser_name:"IceE",
            loser_score:0
        },

        
        {
            winner_name:"Oguri Cap",
            winner_score:3,
            loser_name:"TheGrizzwald",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Sora",
            rival_wins: 5,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Oguri Cap",
                            winner_score:3,
                            loser_name:"Sora",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Oguri Cap",
                            winner_score:3,
                            loser_name:"Sora",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Oguri Cap",
                            winner_score:3,
                            loser_name:"Sora",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "BUMBACHUNGA",
            rival_wins: 1,
            rival_losses:3,
            recent_sets: [
                
                        {
                            winner_name:"Oguri Cap",
                            winner_score:3,
                            loser_name:"BUMBACHUNGA",
                            loser_score:2
                        },
                
                        
                    {
                        loser_name:"Oguri Cap",
                        loser_score:3,
                        winner_name:"BUMBACHUNGA",
                        winner_score:0
                    },
            
                    
                    {
                        loser_name:"Oguri Cap",
                        loser_score:3,
                        winner_name:"BUMBACHUNGA",
                        winner_score:1
                    },
            
                    
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Big_Tilt",
            elo: 1360.509394750322,
            region: "NA",
            slug: "user/d875b9a3",
            confidence: 5,
            position: 109,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Big_Tilt",
            winner_score:3,
            loser_name:"Wear-Tear-Rust",
            loser_score:1
        },

        
        {
            winner_name:"Big_Tilt",
            winner_score:3,
            loser_name:"Midboss",
            loser_score:0
        },

        
        {
            winner_name:"Big_Tilt",
            winner_score:3,
            loser_name:"GamingWarthog",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Midboss",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Big_Tilt",
                            winner_score:3,
                            loser_name:"Midboss",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "amberrr",
            elo: 1357.2960724587351,
            region: "NA",
            slug: "user/a1a4571a",
            confidence: 5,
            position: 110,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"amberrr",
            winner_score:3,
            loser_name:"CjSphinx",
            loser_score:0
        },

        
        {
            winner_name:"amberrr",
            winner_score:3,
            loser_name:"Lucy the Lamia",
            loser_score:2
        },

        
        {
            winner_name:"amberrr",
            winner_score:3,
            loser_name:"Miss__Nightingale",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "CjSphinx",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"amberrr",
                            winner_score:3,
                            loser_name:"CjSphinx",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Lucy the Lamia",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"amberrr",
                            winner_score:3,
                            loser_name:"Lucy the Lamia",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Do It Mix Tho?",
            elo: 1353.6175107001861,
            region: "NA",
            slug: "user/e9a5af54",
            confidence: 4,
            position: 111,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Do It Mix Tho?",
            winner_score:3,
            loser_name:"STONE",
            loser_score:0
        },

        
        {
            winner_name:"Do It Mix Tho?",
            winner_score:3,
            loser_name:"elpheltlovr",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "elpheltlovr",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Do It Mix Tho?",
                            winner_score:3,
                            loser_name:"elpheltlovr",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "AAAA",
            elo: 1353.011750386756,
            region: "EU",
            slug: "user/372c4302",
            confidence: 4,
            position: 112,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"AAAA",
            winner_score:3,
            loser_name:"WhitefangRex",
            loser_score:2
        },

        
        {
            winner_name:"AAAA",
            winner_score:3,
            loser_name:"lisk",
            loser_score:2
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "WhitefangRex",
            rival_wins: 1,
            rival_losses:1,
            recent_sets: [
                
                    {
                        loser_name:"AAAA",
                        loser_score:3,
                        winner_name:"WhitefangRex",
                        winner_score:2
                    },
            
                    
                        {
                            winner_name:"AAAA",
                            winner_score:3,
                            loser_name:"WhitefangRex",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "lisk",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"AAAA",
                            winner_score:3,
                            loser_name:"lisk",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Shadowpelt",
            elo: 1349.6665931010184,
            region: "NA",
            slug: "user/de31c924",
            confidence: 4,
            position: 113,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Shadowpelt",
            winner_score:3,
            loser_name:"SpicyChedderJack",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "SpicyChedderJack",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Shadowpelt",
                            winner_score:3,
                            loser_name:"SpicyChedderJack",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Shadowpelt",
                            winner_score:3,
                            loser_name:"SpicyChedderJack",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "yameteAsh",
            elo: 1349.6665931010184,
            region: "NA",
            slug: "user/4bdff17b",
            confidence: 4,
            position: 114,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"yameteAsh",
            winner_score:3,
            loser_name:"Treehell",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Treehell",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"yameteAsh",
                            winner_score:3,
                            loser_name:"Treehell",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"yameteAsh",
                            winner_score:3,
                            loser_name:"Treehell",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "ColdMill",
            elo: 1349.4115222114283,
            region: "EU",
            slug: "user/8bb4bc2d",
            confidence: 7,
            position: 115,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"ColdMill",
            winner_score:3,
            loser_name:"Noctowlite 13",
            loser_score:1
        },

        
        {
            winner_name:"ColdMill",
            winner_score:3,
            loser_name:"Makoche",
            loser_score:0
        },

        
        {
            winner_name:"ColdMill",
            winner_score:3,
            loser_name:"Panda Yeux",
            loser_score:0
        },

        
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Jay314",
            elo: 1344.1939435804243,
            region: "NA",
            slug: "user/f9b0632f",
            confidence: 11,
            position: 116,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Jay314",
            winner_score:3,
            loser_name:"Fish Liquor",
            loser_score:1
        },

        
        {
            winner_name:"Jay314",
            winner_score:3,
            loser_name:"Lavender",
            loser_score:0
        },

        
        {
            winner_name:"Jay314",
            winner_score:3,
            loser_name:"Elitebabar25",
            loser_score:0
        },

        
        {
            winner_name:"Jay314",
            winner_score:3,
            loser_name:"Chicken Fish",
            loser_score:2
        },

        
        {
            winner_name:"Jay314",
            winner_score:3,
            loser_name:"Tron_ultimate_XX",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Fish Liquor",
            rival_wins: 1,
            rival_losses:1,
            recent_sets: [
                
                    {
                        loser_name:"Jay314",
                        loser_score:3,
                        winner_name:"Fish Liquor",
                        winner_score:0
                    },
            
                    
                        {
                            winner_name:"Jay314",
                            winner_score:3,
                            loser_name:"Fish Liquor",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Chicken Fish",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Jay314",
                            winner_score:3,
                            loser_name:"Chicken Fish",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Akihisa Sendo",
            elo: 1342.6138867234513,
            region: "NA",
            slug: "user/fc6f4a3f",
            confidence: 8,
            position: 117,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Akihisa Sendo",
            winner_score:3,
            loser_name:"Hero M#",
            loser_score:0
        },

        
        {
            winner_name:"Akihisa Sendo",
            winner_score:3,
            loser_name:"Shin Winters",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Shin Winters",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Akihisa Sendo",
                            winner_score:3,
                            loser_name:"Shin Winters",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Akihisa Sendo",
                            winner_score:3,
                            loser_name:"Shin Winters",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "LitAtNightShow",
            elo: 1341.5049314233636,
            region: "NA",
            slug: "user/1240f77a",
            confidence: 10,
            position: 118,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"LitAtNightShow",
            winner_score:3,
            loser_name:"Rodimus Prime",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Rodimus Prime",
            rival_wins: 5,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"LitAtNightShow",
                            winner_score:3,
                            loser_name:"Rodimus Prime",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"LitAtNightShow",
                            winner_score:3,
                            loser_name:"Rodimus Prime",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"LitAtNightShow",
                            winner_score:3,
                            loser_name:"Rodimus Prime",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Mop",
            elo: 1340.3143365499725,
            region: "NA",
            slug: "user/fac03a9e",
            confidence: 6,
            position: 119,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Mop",
            winner_score:3,
            loser_name:"Iris",
            loser_score:1
        },

        
        {
            winner_name:"Mop",
            winner_score:3,
            loser_name:"PlutOh",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Iris",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Mop",
                            winner_score:3,
                            loser_name:"Iris",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Mop",
                            winner_score:3,
                            loser_name:"Iris",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "PlutOh",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Mop",
                            winner_score:3,
                            loser_name:"PlutOh",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Mop",
                            winner_score:3,
                            loser_name:"PlutOh",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "nebbu",
            elo: 1340.169985790788,
            region: "NA",
            slug: "user/c0741203",
            confidence: 5,
            position: 120,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"nebbu",
            winner_score:3,
            loser_name:"ShutenDragoon",
            loser_score:2
        },

        
        {
            winner_name:"nebbu",
            winner_score:3,
            loser_name:"Takahiro",
            loser_score:0
        },

        
        {
            winner_name:"nebbu",
            winner_score:3,
            loser_name:"Shihouin_FGC",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Takahiro",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"nebbu",
                            winner_score:3,
                            loser_name:"Takahiro",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "ShutenDragoon",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"nebbu",
                            winner_score:3,
                            loser_name:"ShutenDragoon",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Ace Wonder",
            elo: 1338.9775835847674,
            region: "NA",
            slug: "user/05e47dd9",
            confidence: 13,
            position: 121,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Ace Wonder",
            winner_score:3,
            loser_name:"Lotad",
            loser_score:2
        },

        
        {
            winner_name:"Ace Wonder",
            winner_score:3,
            loser_name:"Lotad",
            loser_score:0
        },

        
        {
            winner_name:"Ace Wonder",
            winner_score:3,
            loser_name:"Mehkifan",
            loser_score:0
        },

        
        {
            winner_name:"Ace Wonder",
            winner_score:3,
            loser_name:"ShadowMikey",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "ShadowMikey",
            rival_wins: 5,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Ace Wonder",
                            winner_score:3,
                            loser_name:"ShadowMikey",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Ace Wonder",
                            winner_score:3,
                            loser_name:"ShadowMikey",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Ace Wonder",
                            winner_score:3,
                            loser_name:"ShadowMikey",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Lotad",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Ace Wonder",
                            winner_score:3,
                            loser_name:"Lotad",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Ace Wonder",
                            winner_score:3,
                            loser_name:"Lotad",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Zerochel",
            elo: 1337.9965921296061,
            region: "EU",
            slug: "user/377ce5d9",
            confidence: 4,
            position: 122,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Zerochel",
            winner_score:3,
            loser_name:"Alireza",
            loser_score:1
        },

        
        {
            winner_name:"Zerochel",
            winner_score:3,
            loser_name:"EleosStar",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Alireza",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Zerochel",
                            winner_score:3,
                            loser_name:"Alireza",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "EleosStar",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Zerochel",
                            winner_score:3,
                            loser_name:"EleosStar",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "BUMBACHUNGA",
            elo: 1337.6685443286617,
            region: "NA",
            slug: "user/39dcdc1f",
            confidence: 49,
            position: 123,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"BUMBACHUNGA",
            winner_score:3,
            loser_name:"KingofNinjas789",
            loser_score:2
        },

        
        {
            winner_name:"BUMBACHUNGA",
            winner_score:3,
            loser_name:"MysteryRacer21",
            loser_score:1
        },

        
        {
            winner_name:"BUMBACHUNGA",
            winner_score:3,
            loser_name:"Intimidaving",
            loser_score:0
        },

        
        {
            winner_name:"BUMBACHUNGA",
            winner_score:3,
            loser_name:"E2DEKU",
            loser_score:1
        },

        
        {
            winner_name:"BUMBACHUNGA",
            winner_score:3,
            loser_name:"Fish Liquor",
            loser_score:1
        },

        
        {
            winner_name:"BUMBACHUNGA",
            winner_score:3,
            loser_name:"Fish Liquor",
            loser_score:0
        },

        
        {
            winner_name:"BUMBACHUNGA",
            winner_score:3,
            loser_name:"Oguri Cap",
            loser_score:0
        },

        
        {
            winner_name:"BUMBACHUNGA",
            winner_score:3,
            loser_name:"Oguri Cap",
            loser_score:1
        },

        
        {
            winner_name:"BUMBACHUNGA",
            winner_score:3,
            loser_name:"Oguri Cap",
            loser_score:0
        },

        
        {
            winner_name:"BUMBACHUNGA",
            winner_score:3,
            loser_name:"Rennikz",
            loser_score:1
        },

        
        {
            winner_name:"BUMBACHUNGA",
            winner_score:3,
            loser_name:"CoolmasterJG",
            loser_score:1
        },

        
        {
            winner_name:"BUMBACHUNGA",
            winner_score:3,
            loser_name:"CoolmasterJG",
            loser_score:0
        },

        
        {
            winner_name:"BUMBACHUNGA",
            winner_score:3,
            loser_name:"LuckyNaegi",
            loser_score:1
        },

        
        {
            winner_name:"BUMBACHUNGA",
            winner_score:3,
            loser_name:"LuckyNaegi",
            loser_score:0
        },

        
        {
            winner_name:"BUMBACHUNGA",
            winner_score:3,
            loser_name:"Mehkifan",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Oguri Cap",
            rival_wins: 3,
            rival_losses:1,
            recent_sets: [
                
                    {
                        loser_name:"BUMBACHUNGA",
                        loser_score:3,
                        winner_name:"Oguri Cap",
                        winner_score:2
                    },
            
                    
                        {
                            winner_name:"BUMBACHUNGA",
                            winner_score:3,
                            loser_name:"Oguri Cap",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"BUMBACHUNGA",
                            winner_score:3,
                            loser_name:"Oguri Cap",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "KingofNinjas789",
            rival_wins: 1,
            rival_losses:3,
            recent_sets: [
                
                    {
                        loser_name:"BUMBACHUNGA",
                        loser_score:3,
                        winner_name:"KingofNinjas789",
                        winner_score:0
                    },
            
                    
                    {
                        loser_name:"BUMBACHUNGA",
                        loser_score:3,
                        winner_name:"KingofNinjas789",
                        winner_score:0
                    },
            
                    
                    {
                        loser_name:"BUMBACHUNGA",
                        loser_score:3,
                        winner_name:"KingofNinjas789",
                        winner_score:1
                    },
            
                    
            ]
            },

            
            {
            rival_name: "E2DEKU",
            rival_wins: 1,
            rival_losses:2,
            recent_sets: [
                
                    {
                        loser_name:"BUMBACHUNGA",
                        loser_score:3,
                        winner_name:"E2DEKU",
                        winner_score:1
                    },
            
                    
                    {
                        loser_name:"BUMBACHUNGA",
                        loser_score:3,
                        winner_name:"E2DEKU",
                        winner_score:0
                    },
            
                    
                        {
                            winner_name:"BUMBACHUNGA",
                            winner_score:3,
                            loser_name:"E2DEKU",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Rennikz",
            elo: 1337.4308421122826,
            region: "NA",
            slug: "user/1ef47506",
            confidence: 8,
            position: 124,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Rennikz",
            winner_score:3,
            loser_name:"Shadow Joulton",
            loser_score:2
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Shadow Joulton",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Rennikz",
                            winner_score:3,
                            loser_name:"Shadow Joulton",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "winderling",
            elo: 1336.1186867111792,
            region: "UNK",
            slug: "user/96021352",
            confidence: 4,
            position: 125,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"winderling",
            winner_score:3,
            loser_name:"Occurring Gap",
            loser_score:2
        },

        
        {
            winner_name:"winderling",
            winner_score:3,
            loser_name:"Tron_ultimate_XX",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Tron_ultimate_XX",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"winderling",
                            winner_score:3,
                            loser_name:"Tron_ultimate_XX",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Ragna",
            elo: 1333.2895990670931,
            region: "EU",
            slug: "user/e4075444",
            confidence: 10,
            position: 126,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Ragna",
            winner_score:3,
            loser_name:"V.S.ShangaiAliceUwUOwO",
            loser_score:1
        },

        
        {
            winner_name:"Ragna",
            winner_score:3,
            loser_name:"JonySSJ4",
            loser_score:0
        },

        
        {
            winner_name:"Ragna",
            winner_score:3,
            loser_name:"OtaNick",
            loser_score:2
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "V.S.ShangaiAliceUwUOwO",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Ragna",
                            winner_score:3,
                            loser_name:"V.S.ShangaiAliceUwUOwO",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Ragna",
                            winner_score:3,
                            loser_name:"V.S.ShangaiAliceUwUOwO",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "OtaNick",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Ragna",
                            winner_score:3,
                            loser_name:"OtaNick",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Ragna",
                            winner_score:3,
                            loser_name:"OtaNick",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "SpicyChedderJack",
            elo: 1332.6509911539465,
            region: "NA",
            slug: "user/2321d491",
            confidence: 10,
            position: 127,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"SpicyChedderJack",
            winner_score:3,
            loser_name:"BeanutButterBud",
            loser_score:2
        },

        
        {
            winner_name:"SpicyChedderJack",
            winner_score:3,
            loser_name:"BeanutButterBud",
            loser_score:1
        },

        
        {
            winner_name:"SpicyChedderJack",
            winner_score:3,
            loser_name:"Sonickick",
            loser_score:1
        },

        
        {
            winner_name:"SpicyChedderJack",
            winner_score:3,
            loser_name:"Konk",
            loser_score:0
        },

        
        {
            winner_name:"SpicyChedderJack",
            winner_score:3,
            loser_name:"Renna",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "BeanutButterBud",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"SpicyChedderJack",
                            winner_score:3,
                            loser_name:"BeanutButterBud",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"SpicyChedderJack",
                            winner_score:3,
                            loser_name:"BeanutButterBud",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "MetalBlurS",
            elo: 1331.8858513839778,
            region: "NA",
            slug: "user/4ac53514",
            confidence: 14,
            position: 128,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"MetalBlurS",
            winner_score:3,
            loser_name:"Never Block",
            loser_score:2
        },

        
        {
            winner_name:"MetalBlurS",
            winner_score:3,
            loser_name:"Never Block",
            loser_score:0
        },

        
        {
            winner_name:"MetalBlurS",
            winner_score:3,
            loser_name:"Eternum",
            loser_score:0
        },

        
        {
            winner_name:"MetalBlurS",
            winner_score:3,
            loser_name:"DanteRebellionX",
            loser_score:0
        },

        
        {
            winner_name:"MetalBlurS",
            winner_score:3,
            loser_name:"DanteRebellionX",
            loser_score:1
        },

        
        {
            winner_name:"MetalBlurS",
            winner_score:3,
            loser_name:"CharizardX",
            loser_score:0
        },

        
        {
            winner_name:"MetalBlurS",
            winner_score:3,
            loser_name:"Arkanjin",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Never Block",
            rival_wins: 2,
            rival_losses:1,
            recent_sets: [
                
                        {
                            winner_name:"MetalBlurS",
                            winner_score:3,
                            loser_name:"Never Block",
                            loser_score:2
                        },
                
                        
                    {
                        loser_name:"MetalBlurS",
                        loser_score:3,
                        winner_name:"Never Block",
                        winner_score:1
                    },
            
                    
                        {
                            winner_name:"MetalBlurS",
                            winner_score:3,
                            loser_name:"Never Block",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "hotdog8642",
            elo: 1330.3479234997872,
            region: "NA",
            slug: "user/66b96b3f",
            confidence: 11,
            position: 129,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"hotdog8642",
            winner_score:3,
            loser_name:"MetalBlurS",
            loser_score:1
        },

        
        {
            winner_name:"hotdog8642",
            winner_score:3,
            loser_name:"Wool",
            loser_score:0
        },

        
        {
            winner_name:"hotdog8642",
            winner_score:3,
            loser_name:"Eternum",
            loser_score:0
        },

        
        {
            winner_name:"hotdog8642",
            winner_score:3,
            loser_name:"DanteRebellionX",
            loser_score:1
        },

        
        {
            winner_name:"hotdog8642",
            winner_score:3,
            loser_name:"Kentoki",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Wool",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"hotdog8642",
                            winner_score:3,
                            loser_name:"Wool",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"hotdog8642",
                            winner_score:3,
                            loser_name:"Wool",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Yellow_SB2",
            elo: 1329.7596111927849,
            region: "NA",
            slug: "user/2a9e97ae",
            confidence: 10,
            position: 130,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Yellow_SB2",
            winner_score:3,
            loser_name:"ShadowMikey",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "ShadowMikey",
            rival_wins: 5,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Yellow_SB2",
                            winner_score:3,
                            loser_name:"ShadowMikey",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Yellow_SB2",
                            winner_score:3,
                            loser_name:"ShadowMikey",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Yellow_SB2",
                            winner_score:3,
                            loser_name:"ShadowMikey",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Dave (UNPOSSIBLE)",
            elo: 1325.9875407066074,
            region: "NA",
            slug: "user/658d1883",
            confidence: 4,
            position: 131,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Dave (UNPOSSIBLE)",
            winner_score:3,
            loser_name:"Dr.Ragnarok",
            loser_score:0
        },

        
        {
            winner_name:"Dave (UNPOSSIBLE)",
            winner_score:3,
            loser_name:"Haji",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Dr.Ragnarok",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Dave (UNPOSSIBLE)",
                            winner_score:3,
                            loser_name:"Dr.Ragnarok",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "CrimShade",
            elo: 1323.2701805375484,
            region: "NA",
            slug: "user/762af489",
            confidence: 4,
            position: 132,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"CrimShade",
            winner_score:3,
            loser_name:"Shihouin_FGC",
            loser_score:0
        },

        
        {
            winner_name:"CrimShade",
            winner_score:3,
            loser_name:"DuckiePlz",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Shihouin_FGC",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"CrimShade",
                            winner_score:3,
                            loser_name:"Shihouin_FGC",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Never Block",
            elo: 1320.9898350026076,
            region: "NA",
            slug: "user/1dc503f3",
            confidence: 6,
            position: 133,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Never Block",
            winner_score:3,
            loser_name:"MetalBlurS",
            loser_score:1
        },

        
        {
            winner_name:"Never Block",
            winner_score:3,
            loser_name:"DanteRebellionX",
            loser_score:2
        },

        
        {
            winner_name:"Never Block",
            winner_score:3,
            loser_name:"jak_d_ripr",
            loser_score:0
        },

        
        {
            winner_name:"Never Block",
            winner_score:3,
            loser_name:"LILBOWT",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "MetalBlurS",
            rival_wins: 1,
            rival_losses:2,
            recent_sets: [
                
                    {
                        loser_name:"Never Block",
                        loser_score:3,
                        winner_name:"MetalBlurS",
                        winner_score:2
                    },
            
                    
                        {
                            winner_name:"Never Block",
                            winner_score:3,
                            loser_name:"MetalBlurS",
                            loser_score:1
                        },
                
                        
                    {
                        loser_name:"Never Block",
                        loser_score:3,
                        winner_name:"MetalBlurS",
                        winner_score:0
                    },
            
                    
            ]
            },

            
            {
            rival_name: "DanteRebellionX",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Never Block",
                            winner_score:3,
                            loser_name:"DanteRebellionX",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "jak_d_ripr",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Never Block",
                            winner_score:3,
                            loser_name:"jak_d_ripr",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Elitebabar25",
            elo: 1309.834599118109,
            region: "EU",
            slug: "user/866cd5d9",
            confidence: 9,
            position: 134,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Elitebabar25",
            winner_score:3,
            loser_name:"Mookeh",
            loser_score:1
        },

        
        {
            winner_name:"Elitebabar25",
            winner_score:3,
            loser_name:"luckidyne",
            loser_score:2
        },

        
        {
            winner_name:"Elitebabar25",
            winner_score:3,
            loser_name:"melody?",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "melody?",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Elitebabar25",
                            winner_score:3,
                            loser_name:"melody?",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Elitebabar25",
                            winner_score:3,
                            loser_name:"melody?",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "luckidyne",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Elitebabar25",
                            winner_score:3,
                            loser_name:"luckidyne",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Elitebabar25",
                            winner_score:3,
                            loser_name:"luckidyne",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "canqkate",
            elo: 1307.7510137479123,
            region: "UNK",
            slug: "user/996b0fd7",
            confidence: 2,
            position: 135,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"canqkate",
            winner_score:3,
            loser_name:"Psyco",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Psyco",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"canqkate",
                            winner_score:3,
                            loser_name:"Psyco",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "EinAblaze",
            elo: 1304.1961825134322,
            region: "SA",
            slug: "user/6334a6bc",
            confidence: 4,
            position: 136,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"EinAblaze",
            winner_score:3,
            loser_name:"Lavender",
            loser_score:2
        },

        
        {
            winner_name:"EinAblaze",
            winner_score:3,
            loser_name:"TvError",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Lavender",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"EinAblaze",
                            winner_score:3,
                            loser_name:"Lavender",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "YOGAMEWIZARD",
            elo: 1303.7976822188296,
            region: "NA",
            slug: "user/38b9de27",
            confidence: 6,
            position: 137,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"YOGAMEWIZARD",
            winner_score:3,
            loser_name:"Nago",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Nago",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"YOGAMEWIZARD",
                            winner_score:3,
                            loser_name:"Nago",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"YOGAMEWIZARD",
                            winner_score:3,
                            loser_name:"Nago",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "CoolmasterJG",
            elo: 1303.6435651575466,
            region: "NA",
            slug: "user/dc940523",
            confidence: 14,
            position: 138,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"CoolmasterJG",
            winner_score:3,
            loser_name:"Oguri Cap",
            loser_score:2
        },

        
        {
            winner_name:"CoolmasterJG",
            winner_score:3,
            loser_name:"LuckyNaegi",
            loser_score:1
        },

        
        {
            winner_name:"CoolmasterJG",
            winner_score:3,
            loser_name:"LuckyNaegi",
            loser_score:2
        },

        
        {
            winner_name:"CoolmasterJG",
            winner_score:3,
            loser_name:"Chriugh",
            loser_score:2
        },

        
        {
            winner_name:"CoolmasterJG",
            winner_score:3,
            loser_name:"Mehkifan",
            loser_score:2
        },

        
        {
            winner_name:"CoolmasterJG",
            winner_score:3,
            loser_name:"Pokkegirl",
            loser_score:0
        },

        
        {
            winner_name:"CoolmasterJG",
            winner_score:3,
            loser_name:"Patneko",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "LuckyNaegi",
            rival_wins: 2,
            rival_losses:2,
            recent_sets: [
                
                        {
                            winner_name:"CoolmasterJG",
                            winner_score:3,
                            loser_name:"LuckyNaegi",
                            loser_score:1
                        },
                
                        
                    {
                        loser_name:"CoolmasterJG",
                        loser_score:3,
                        winner_name:"LuckyNaegi",
                        winner_score:2
                    },
            
                    
                        {
                            winner_name:"CoolmasterJG",
                            winner_score:3,
                            loser_name:"LuckyNaegi",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Kanzuki",
            elo: 1301.0265455183292,
            region: "NA",
            slug: "user/7d1a7cdc",
            confidence: 2,
            position: 139,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Kanzuki",
            winner_score:3,
            loser_name:"YUKARIMETA",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "YUKARIMETA",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Kanzuki",
                            winner_score:3,
                            loser_name:"YUKARIMETA",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "STONE",
            elo: 1300.5068960799385,
            region: "UNK",
            slug: "NONE",
            confidence: 3,
            position: 140,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"STONE",
            winner_score:3,
            loser_name:"Samael",
            loser_score:2
        },

        
        {
            winner_name:"STONE",
            winner_score:3,
            loser_name:"Cytosine",
            loser_score:2
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Cytosine",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"STONE",
                            winner_score:3,
                            loser_name:"Cytosine",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Samael",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"STONE",
                            winner_score:3,
                            loser_name:"Samael",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "dog",
            elo: 1298.5921503668735,
            region: "OCE",
            slug: "user/7ab7ef39",
            confidence: 2,
            position: 141,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"dog",
            winner_score:3,
            loser_name:"Eccentric_Thistle",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Eccentric_Thistle",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"dog",
                            winner_score:3,
                            loser_name:"Eccentric_Thistle",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "lupeslounge",
            elo: 1298.143070578979,
            region: "NA",
            slug: "user/6e793038",
            confidence: 4,
            position: 142,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"lupeslounge",
            winner_score:3,
            loser_name:"Sanaito",
            loser_score:1
        },

        
        {
            winner_name:"lupeslounge",
            winner_score:3,
            loser_name:"Zagorsek",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Sanaito",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"lupeslounge",
                            winner_score:3,
                            loser_name:"Sanaito",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Zagorsek",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"lupeslounge",
                            winner_score:3,
                            loser_name:"Zagorsek",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "SkullRonin13",
            elo: 1296.1472218408085,
            region: "NA",
            slug: "user/dcfad6df",
            confidence: 4,
            position: 143,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"SkullRonin13",
            winner_score:3,
            loser_name:"Night_Hunter47",
            loser_score:1
        },

        
        {
            winner_name:"SkullRonin13",
            winner_score:3,
            loser_name:"IceE",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Night_Hunter47",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"SkullRonin13",
                            winner_score:3,
                            loser_name:"Night_Hunter47",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "IceE",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"SkullRonin13",
                            winner_score:3,
                            loser_name:"IceE",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Mr.Lightningbolt",
            elo: 1290.913207450462,
            region: "NA",
            slug: "user/efa8826e",
            confidence: 4,
            position: 144,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Mr.Lightningbolt",
            winner_score:3,
            loser_name:"soorly",
            loser_score:1
        },

        
        {
            winner_name:"Mr.Lightningbolt",
            winner_score:3,
            loser_name:"HeyItsAmber99",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "soorly",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Mr.Lightningbolt",
                            winner_score:3,
                            loser_name:"soorly",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "HeyItsAmber99",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Mr.Lightningbolt",
                            winner_score:3,
                            loser_name:"HeyItsAmber99",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "LuckyNaegi",
            elo: 1288.9417188884563,
            region: "NA",
            slug: "user/84d50933",
            confidence: 27,
            position: 145,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"LuckyNaegi",
            winner_score:3,
            loser_name:"Fish Liquor",
            loser_score:0
        },

        
        {
            winner_name:"LuckyNaegi",
            winner_score:3,
            loser_name:"Oguri Cap",
            loser_score:1
        },

        
        {
            winner_name:"LuckyNaegi",
            winner_score:3,
            loser_name:"CoolmasterJG",
            loser_score:2
        },

        
        {
            winner_name:"LuckyNaegi",
            winner_score:3,
            loser_name:"CoolmasterJG",
            loser_score:2
        },

        
        {
            winner_name:"LuckyNaegi",
            winner_score:3,
            loser_name:"JGotchaBEEzy",
            loser_score:0
        },

        
        {
            winner_name:"LuckyNaegi",
            winner_score:3,
            loser_name:"JGotchaBEEzy",
            loser_score:1
        },

        
        {
            winner_name:"LuckyNaegi",
            winner_score:3,
            loser_name:"Trickster?",
            loser_score:0
        },

        
        {
            winner_name:"LuckyNaegi",
            winner_score:3,
            loser_name:"Yanase Koi",
            loser_score:0
        },

        
        {
            winner_name:"LuckyNaegi",
            winner_score:3,
            loser_name:"IceE",
            loser_score:2
        },

        
        {
            winner_name:"LuckyNaegi",
            winner_score:3,
            loser_name:"Chriswill1984",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "CoolmasterJG",
            rival_wins: 2,
            rival_losses:2,
            recent_sets: [
                
                    {
                        loser_name:"LuckyNaegi",
                        loser_score:3,
                        winner_name:"CoolmasterJG",
                        winner_score:1
                    },
            
                    
                        {
                            winner_name:"LuckyNaegi",
                            winner_score:3,
                            loser_name:"CoolmasterJG",
                            loser_score:2
                        },
                
                        
                    {
                        loser_name:"LuckyNaegi",
                        loser_score:3,
                        winner_name:"CoolmasterJG",
                        winner_score:2
                    },
            
                    
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Mallaclaqclaq123",
            elo: 1283.5313698591735,
            region: "NA",
            slug: "user/ee332be2",
            confidence: 8,
            position: 146,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Mallaclaqclaq123",
            winner_score:3,
            loser_name:"Zamurai Cris",
            loser_score:0
        },

        
        {
            winner_name:"Mallaclaqclaq123",
            winner_score:3,
            loser_name:"MKQueazy",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "MKQueazy",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Mallaclaqclaq123",
                            winner_score:3,
                            loser_name:"MKQueazy",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Mallaclaqclaq123",
                            winner_score:3,
                            loser_name:"MKQueazy",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "EX Falchion",
            elo: 1282.3493066244996,
            region: "NA",
            slug: "user/7929fcfc",
            confidence: 8,
            position: 147,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"EX Falchion",
            winner_score:3,
            loser_name:"MisfitxPanda",
            loser_score:0
        },

        
        {
            winner_name:"EX Falchion",
            winner_score:3,
            loser_name:"Tortree",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Tortree",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"EX Falchion",
                            winner_score:3,
                            loser_name:"Tortree",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"EX Falchion",
                            winner_score:3,
                            loser_name:"Tortree",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "MisfitxPanda",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"EX Falchion",
                            winner_score:3,
                            loser_name:"MisfitxPanda",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"EX Falchion",
                            winner_score:3,
                            loser_name:"MisfitxPanda",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Dr.Naomi's Nice Naturals",
            elo: 1281.6027899521998,
            region: "NA",
            slug: "user/90465418",
            confidence: 8,
            position: 148,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Dr.Naomi's Nice Naturals",
            winner_score:3,
            loser_name:"Fish Liquor",
            loser_score:1
        },

        
        {
            winner_name:"Dr.Naomi's Nice Naturals",
            winner_score:3,
            loser_name:"LilSoonerFanInMO",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Fish Liquor",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Dr.Naomi's Nice Naturals",
                            winner_score:3,
                            loser_name:"Fish Liquor",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Dr.Naomi's Nice Naturals",
                            winner_score:3,
                            loser_name:"Fish Liquor",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "soorly",
            elo: 1281.421316033458,
            region: "NA",
            slug: "user/6d93888d",
            confidence: 5,
            position: 149,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"soorly",
            winner_score:3,
            loser_name:"Purps",
            loser_score:1
        },

        
        {
            winner_name:"soorly",
            winner_score:3,
            loser_name:"FLIPPIN OUT",
            loser_score:1
        },

        
        {
            winner_name:"soorly",
            winner_score:3,
            loser_name:"HeyItsAmber99",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Purps",
            rival_wins: 1,
            rival_losses:1,
            recent_sets: [
                
                        {
                            winner_name:"soorly",
                            winner_score:3,
                            loser_name:"Purps",
                            loser_score:1
                        },
                
                        
                    {
                        loser_name:"soorly",
                        loser_score:3,
                        winner_name:"Purps",
                        winner_score:1
                    },
            
                    
            ]
            },

            
            {
            rival_name: "HeyItsAmber99",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"soorly",
                            winner_score:3,
                            loser_name:"HeyItsAmber99",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "SSBSonic",
            elo: 1280.356512830878,
            region: "UNK",
            slug: "user/fc6763c6",
            confidence: 4,
            position: 150,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"SSBSonic",
            winner_score:3,
            loser_name:"LuckyNaegi",
            loser_score:2
        },

        
        {
            winner_name:"SSBSonic",
            winner_score:3,
            loser_name:"Pokkegirl",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Pokkegirl",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"SSBSonic",
                            winner_score:3,
                            loser_name:"Pokkegirl",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Goji",
            elo: 1274.048664069182,
            region: "NA",
            slug: "user/cfe9de71",
            confidence: 8,
            position: 151,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Goji",
            winner_score:3,
            loser_name:"Mop",
            loser_score:2
        },

        
        {
            winner_name:"Goji",
            winner_score:3,
            loser_name:"Blue Thunder",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Mop",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Goji",
                            winner_score:3,
                            loser_name:"Mop",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Goji",
                            winner_score:3,
                            loser_name:"Mop",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "hyperHICO",
            elo: 1271.999365176371,
            region: "NA",
            slug: "user/7d316eac",
            confidence: 4,
            position: 152,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"hyperHICO",
            winner_score:3,
            loser_name:"Johnny Tatsumi",
            loser_score:0
        },

        
        {
            winner_name:"hyperHICO",
            winner_score:3,
            loser_name:"Babel",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Johnny Tatsumi",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"hyperHICO",
                            winner_score:3,
                            loser_name:"Johnny Tatsumi",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Babel",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"hyperHICO",
                            winner_score:3,
                            loser_name:"Babel",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Jdragonmaster",
            elo: 1270.389728749422,
            region: "NA",
            slug: "user/a8d0b49a",
            confidence: 4,
            position: 153,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Jdragonmaster",
            winner_score:3,
            loser_name:"Test",
            loser_score:0
        },

        
        {
            winner_name:"Jdragonmaster",
            winner_score:3,
            loser_name:"Mr. Fuzz",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Test",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Jdragonmaster",
                            winner_score:3,
                            loser_name:"Test",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Mr. Fuzz",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Jdragonmaster",
                            winner_score:3,
                            loser_name:"Mr. Fuzz",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Authentic Matcha Drink",
            elo: 1270.09530196225,
            region: "NA",
            slug: "user/4fce4e32",
            confidence: 5,
            position: 154,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Authentic Matcha Drink",
            winner_score:3,
            loser_name:"Glimbo the Gnome",
            loser_score:2
        },

        
        {
            winner_name:"Authentic Matcha Drink",
            winner_score:3,
            loser_name:"Colossus",
            loser_score:1
        },

        
        {
            winner_name:"Authentic Matcha Drink",
            winner_score:3,
            loser_name:"Sicras",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Glimbo the Gnome",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Authentic Matcha Drink",
                            winner_score:3,
                            loser_name:"Glimbo the Gnome",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Colossus",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Authentic Matcha Drink",
                            winner_score:3,
                            loser_name:"Colossus",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Ranga",
            elo: 1266.1643600596512,
            region: "OCE",
            slug: "user/9c40bb79",
            confidence: 6,
            position: 155,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Ranga",
            winner_score:3,
            loser_name:"Garuga",
            loser_score:2
        },

        
        {
            winner_name:"Ranga",
            winner_score:3,
            loser_name:"Seventh Child",
            loser_score:0
        },

        
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "MobiusRaven",
            elo: 1262.3630808047014,
            region: "NA",
            slug: "user/c1ba8619",
            confidence: 8,
            position: 156,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"MobiusRaven",
            winner_score:3,
            loser_name:"Woe90",
            loser_score:2
        },

        
        {
            winner_name:"MobiusRaven",
            winner_score:3,
            loser_name:"Xeagas",
            loser_score:1
        },

        
        {
            winner_name:"MobiusRaven",
            winner_score:3,
            loser_name:"DGF",
            loser_score:2
        },

        
        {
            winner_name:"MobiusRaven",
            winner_score:3,
            loser_name:"CocoJudgesYou",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Woe90",
            rival_wins: 1,
            rival_losses:2,
            recent_sets: [
                
                    {
                        loser_name:"MobiusRaven",
                        loser_score:3,
                        winner_name:"Woe90",
                        winner_score:2
                    },
            
                    
                        {
                            winner_name:"MobiusRaven",
                            winner_score:3,
                            loser_name:"Woe90",
                            loser_score:2
                        },
                
                        
                    {
                        loser_name:"MobiusRaven",
                        loser_score:3,
                        winner_name:"Woe90",
                        winner_score:1
                    },
            
                    
            ]
            },

            
            {
            rival_name: "Xeagas",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"MobiusRaven",
                            winner_score:3,
                            loser_name:"Xeagas",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Soulkitten23",
            elo: 1259.0037182344272,
            region: "NA",
            slug: "user/fc8d6bc7",
            confidence: 3,
            position: 157,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Soulkitten23",
            winner_score:3,
            loser_name:"GamingWarthog",
            loser_score:2
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "GamingWarthog",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Soulkitten23",
                            winner_score:3,
                            loser_name:"GamingWarthog",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Hinotoriz",
            elo: 1257.897871045653,
            region: "ASIA",
            slug: "user/bde43c0a",
            confidence: 4,
            position: 158,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Hinotoriz",
            winner_score:3,
            loser_name:"BALLxZA",
            loser_score:1
        },

        
        {
            winner_name:"Hinotoriz",
            winner_score:3,
            loser_name:"Manow",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "BALLxZA",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Hinotoriz",
                            winner_score:3,
                            loser_name:"BALLxZA",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "AzureBlaze",
            elo: 1256.785474540001,
            region: "ASIA",
            slug: "user/8fc24423",
            confidence: 4,
            position: 159,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"AzureBlaze",
            winner_score:3,
            loser_name:"talking_chicken",
            loser_score:1
        },

        
        {
            winner_name:"AzureBlaze",
            winner_score:3,
            loser_name:"ZuBooks",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "ZuBooks",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"AzureBlaze",
                            winner_score:3,
                            loser_name:"ZuBooks",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Thejimmy246",
            elo: 1256.696610796186,
            region: "NA",
            slug: "user/721214b2",
            confidence: 4,
            position: 160,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Thejimmy246",
            winner_score:3,
            loser_name:"Azor DC",
            loser_score:0
        },

        
        {
            winner_name:"Thejimmy246",
            winner_score:3,
            loser_name:"MH Rox",
            loser_score:2
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Azor DC",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Thejimmy246",
                            winner_score:3,
                            loser_name:"Azor DC",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "MH Rox",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Thejimmy246",
                            winner_score:3,
                            loser_name:"MH Rox",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "MMDK",
            elo: 1256.3023676841294,
            region: "ASIA",
            slug: "user/c4ffdadf",
            confidence: 2,
            position: 161,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"MMDK",
            winner_score:3,
            loser_name:"L1",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "L1",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"MMDK",
                            winner_score:3,
                            loser_name:"L1",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Johnny Tatsumi",
            elo: 1253.888902469928,
            region: "NA",
            slug: "user/d09de9c8",
            confidence: 4,
            position: 162,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Johnny Tatsumi",
            winner_score:3,
            loser_name:"Taki",
            loser_score:1
        },

        
        {
            winner_name:"Johnny Tatsumi",
            winner_score:3,
            loser_name:"JBC6382",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Taki",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Johnny Tatsumi",
                            winner_score:3,
                            loser_name:"Taki",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Sorana",
            elo: 1253.1611831355835,
            region: "UNK",
            slug: "user/185022ba",
            confidence: 2,
            position: 163,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Sorana",
            winner_score:3,
            loser_name:"JR121",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "JR121",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Sorana",
                            winner_score:3,
                            loser_name:"JR121",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "CjSphinx",
            elo: 1247.7370977559226,
            region: "UNK",
            slug: "user/35ac57bb",
            confidence: 5,
            position: 164,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"CjSphinx",
            winner_score:3,
            loser_name:"CocoJudgesYou",
            loser_score:1
        },

        
        {
            winner_name:"CjSphinx",
            winner_score:3,
            loser_name:"Scrappy Sensei",
            loser_score:1
        },

        
        {
            winner_name:"CjSphinx",
            winner_score:3,
            loser_name:"Miss__Nightingale",
            loser_score:2
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Scrappy Sensei",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"CjSphinx",
                            winner_score:3,
                            loser_name:"Scrappy Sensei",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "CocoJudgesYou",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"CjSphinx",
                            winner_score:3,
                            loser_name:"CocoJudgesYou",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Glimbo the Gnome",
            elo: 1247.101076505509,
            region: "NA",
            slug: "user/35ad67c1",
            confidence: 4,
            position: 165,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Glimbo the Gnome",
            winner_score:3,
            loser_name:"Carrie",
            loser_score:0
        },

        
        {
            winner_name:"Glimbo the Gnome",
            winner_score:3,
            loser_name:"Colossus",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Carrie",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Glimbo the Gnome",
                            winner_score:3,
                            loser_name:"Carrie",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "BetaTester881",
            elo: 1246.6296582754126,
            region: "UNK",
            slug: "user/fa6091d8",
            confidence: 2,
            position: 166,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"BetaTester881",
            winner_score:3,
            loser_name:"Joridy",
            loser_score:2
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Joridy",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"BetaTester881",
                            winner_score:3,
                            loser_name:"Joridy",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Canned",
            elo: 1245.829831685668,
            region: "NA",
            slug: "user/bab3159b",
            confidence: 4,
            position: 167,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Canned",
            winner_score:3,
            loser_name:"Patneko",
            loser_score:0
        },

        
        {
            winner_name:"Canned",
            winner_score:3,
            loser_name:"Redlykerozes",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Patneko",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Canned",
                            winner_score:3,
                            loser_name:"Patneko",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "wicca",
            elo: 1245.3255651694099,
            region: "OCE",
            slug: "user/28d1d61b",
            confidence: 4,
            position: 168,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"wicca",
            winner_score:3,
            loser_name:"iDeeKay",
            loser_score:0
        },

        
        {
            winner_name:"wicca",
            winner_score:3,
            loser_name:"Chalorcane",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "iDeeKay",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"wicca",
                            winner_score:3,
                            loser_name:"iDeeKay",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Chalorcane",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"wicca",
                            winner_score:3,
                            loser_name:"Chalorcane",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Wool",
            elo: 1235.4564944902274,
            region: "NA",
            slug: "user/15219533",
            confidence: 14,
            position: 169,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Wool",
            winner_score:3,
            loser_name:"EX Falchion",
            loser_score:0
        },

        
        {
            winner_name:"Wool",
            winner_score:3,
            loser_name:"SABER",
            loser_score:0
        },

        
        {
            winner_name:"Wool",
            winner_score:3,
            loser_name:"pdhewitt",
            loser_score:0
        },

        
        {
            winner_name:"Wool",
            winner_score:3,
            loser_name:"Greatmario64",
            loser_score:0
        },

        
        {
            winner_name:"Wool",
            winner_score:3,
            loser_name:"Play Melty",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Play Melty",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Wool",
                            winner_score:3,
                            loser_name:"Play Melty",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Wool",
                            winner_score:3,
                            loser_name:"Play Melty",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Lucy the Lamia",
            elo: 1228.498242703043,
            region: "NA",
            slug: "user/9b67998a",
            confidence: 10,
            position: 170,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Lucy the Lamia",
            winner_score:3,
            loser_name:"CjSphinx",
            loser_score:1
        },

        
        {
            winner_name:"Lucy the Lamia",
            winner_score:3,
            loser_name:"CocoJudgesYou",
            loser_score:0
        },

        
        {
            winner_name:"Lucy the Lamia",
            winner_score:3,
            loser_name:"Tron_ultimate_XX",
            loser_score:0
        },

        
        {
            winner_name:"Lucy the Lamia",
            winner_score:3,
            loser_name:"serraph",
            loser_score:2
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "CocoJudgesYou",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Lucy the Lamia",
                            winner_score:3,
                            loser_name:"CocoJudgesYou",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "SleepyheadDX",
            elo: 1228.0819510412937,
            region: "EU",
            slug: "user/d2d60ba3",
            confidence: 9,
            position: 171,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"SleepyheadDX",
            winner_score:3,
            loser_name:"Moscamulera",
            loser_score:1
        },

        
        {
            winner_name:"SleepyheadDX",
            winner_score:3,
            loser_name:"Makoche",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Moscamulera",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"SleepyheadDX",
                            winner_score:3,
                            loser_name:"Moscamulera",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"SleepyheadDX",
                            winner_score:3,
                            loser_name:"Moscamulera",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Sanaito",
            elo: 1227.8660551266544,
            region: "NA",
            slug: "user/4f12aafb",
            confidence: 4,
            position: 172,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Sanaito",
            winner_score:3,
            loser_name:"Zagorsek",
            loser_score:1
        },

        
        {
            winner_name:"Sanaito",
            winner_score:3,
            loser_name:"Foam Root",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Zagorsek",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Sanaito",
                            winner_score:3,
                            loser_name:"Zagorsek",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Treehell",
            elo: 1227.7486498901897,
            region: "NA",
            slug: "user/51fc25d3",
            confidence: 4,
            position: 173,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Treehell",
            winner_score:3,
            loser_name:"RavenCaol",
            loser_score:2
        },

        
        {
            winner_name:"Treehell",
            winner_score:3,
            loser_name:"EnnisHam",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "RavenCaol",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Treehell",
                            winner_score:3,
                            loser_name:"RavenCaol",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "EnnisHam",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Treehell",
                            winner_score:3,
                            loser_name:"EnnisHam",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "JGotchaBEEzy",
            elo: 1227.4017132529477,
            region: "NA",
            slug: "user/f144924e",
            confidence: 10,
            position: 174,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"JGotchaBEEzy",
            winner_score:3,
            loser_name:"Oguri Cap",
            loser_score:1
        },

        
        {
            winner_name:"JGotchaBEEzy",
            winner_score:3,
            loser_name:"Jazzcuzzi",
            loser_score:0
        },

        
        {
            winner_name:"JGotchaBEEzy",
            winner_score:3,
            loser_name:"Ruby Slinger",
            loser_score:1
        },

        
        {
            winner_name:"JGotchaBEEzy",
            winner_score:3,
            loser_name:"Patneko",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Oguri Cap",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"JGotchaBEEzy",
                            winner_score:3,
                            loser_name:"Oguri Cap",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "A-Rew",
            elo: 1226.6648756965244,
            region: "ASIA",
            slug: "user/9680cb1d",
            confidence: 2,
            position: 175,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"A-Rew",
            winner_score:3,
            loser_name:"Raranrorn",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Raranrorn",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"A-Rew",
                            winner_score:3,
                            loser_name:"Raranrorn",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "JR121",
            elo: 1226.5320870264172,
            region: "NA",
            slug: "user/482bb1df",
            confidence: 6,
            position: 176,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"JR121",
            winner_score:3,
            loser_name:"Moose",
            loser_score:2
        },

        
        {
            winner_name:"JR121",
            winner_score:3,
            loser_name:"SilverTabby",
            loser_score:0
        },

        
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Zachary Lacy",
            elo: 1226.5002532582484,
            region: "NA",
            slug: "user/757a10f1",
            confidence: 4,
            position: 177,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Zachary Lacy",
            winner_score:3,
            loser_name:"DGF",
            loser_score:2
        },

        
        {
            winner_name:"Zachary Lacy",
            winner_score:3,
            loser_name:"Scrappy Sensei",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "DGF",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Zachary Lacy",
                            winner_score:3,
                            loser_name:"DGF",
                            loser_score:2
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Scrappy Sensei",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Zachary Lacy",
                            winner_score:3,
                            loser_name:"Scrappy Sensei",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "lisk",
            elo: 1226.4984358286283,
            region: "UNK",
            slug: "NONE",
            confidence: 4,
            position: 178,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"lisk",
            winner_score:3,
            loser_name:"Norrin Radd",
            loser_score:0
        },

        
        {
            winner_name:"lisk",
            winner_score:3,
            loser_name:"Fluospace",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Norrin Radd",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"lisk",
                            winner_score:3,
                            loser_name:"Norrin Radd",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Fluospace",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"lisk",
                            winner_score:3,
                            loser_name:"Fluospace",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Purps",
            elo: 1224.3338675612126,
            region: "NA",
            slug: "user/4b1d555b",
            confidence: 3,
            position: 179,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Purps",
            winner_score:3,
            loser_name:"soorly",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "soorly",
            rival_wins: 1,
            rival_losses:1,
            recent_sets: [
                
                    {
                        loser_name:"Purps",
                        loser_score:3,
                        winner_name:"soorly",
                        winner_score:1
                    },
            
                    
                        {
                            winner_name:"Purps",
                            winner_score:3,
                            loser_name:"soorly",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Nirvana",
            elo: 1221.283083770328,
            region: "NA",
            slug: "user/122c8f1a",
            confidence: 4,
            position: 180,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Nirvana",
            winner_score:3,
            loser_name:"Kentoki",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Kentoki",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Nirvana",
                            winner_score:3,
                            loser_name:"Kentoki",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Nirvana",
                            winner_score:3,
                            loser_name:"Kentoki",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Mahihkan Sky",
            elo: 1220.980585882377,
            region: "NA",
            slug: "user/1981f799",
            confidence: 8,
            position: 181,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Mahihkan Sky",
            winner_score:3,
            loser_name:"Neptastic",
            loser_score:1
        },

        
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Carrie",
            elo: 1217.7114266484432,
            region: "NA",
            slug: "user/c2d92d7a",
            confidence: 4,
            position: 182,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Carrie",
            winner_score:3,
            loser_name:"Tack7800",
            loser_score:2
        },

        
        {
            winner_name:"Carrie",
            winner_score:3,
            loser_name:"Sicras",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Sicras",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Carrie",
                            winner_score:3,
                            loser_name:"Sicras",
                            loser_score:1
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Tack7800",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Carrie",
                            winner_score:3,
                            loser_name:"Tack7800",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Psyco",
            elo: 1217.0405466922866,
            region: "ASIA",
            slug: "user/1df290d4",
            confidence: 2,
            position: 183,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Psyco",
            winner_score:3,
            loser_name:"Weebmaru",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Weebmaru",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Psyco",
                            winner_score:3,
                            loser_name:"Weebmaru",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "ShutenDragoon",
            elo: 1215.5623786183246,
            region: "NA",
            slug: "user/27f8b03b",
            confidence: 3,
            position: 184,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"ShutenDragoon",
            winner_score:3,
            loser_name:"DuckiePlz",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "DuckiePlz",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"ShutenDragoon",
                            winner_score:3,
                            loser_name:"DuckiePlz",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "bweans",
            elo: 1209.170635731105,
            region: "NA",
            slug: "user/71dad7ab",
            confidence: 22,
            position: 185,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"bweans",
            winner_score:3,
            loser_name:"Moorcas",
            loser_score:1
        },

        
        {
            winner_name:"bweans",
            winner_score:3,
            loser_name:"MetalBlurS",
            loser_score:0
        },

        
        {
            winner_name:"bweans",
            winner_score:3,
            loser_name:"hotdog8642",
            loser_score:2
        },

        
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Jrock",
            elo: 1208.1533834773738,
            region: "NA",
            slug: "user/9f54ff46",
            confidence: 6,
            position: 186,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Jrock",
            winner_score:3,
            loser_name:"Garryth",
            loser_score:0
        },

        
        {
            winner_name:"Jrock",
            winner_score:3,
            loser_name:"elpheltlovr",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "elpheltlovr",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Jrock",
                            winner_score:3,
                            loser_name:"elpheltlovr",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Night_Hunter47",
            elo: 1207.1438097508774,
            region: "UNK",
            slug: "user/ce6ace6e",
            confidence: 9,
            position: 187,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Night_Hunter47",
            winner_score:3,
            loser_name:"Chriugh",
            loser_score:2
        },

        
        {
            winner_name:"Night_Hunter47",
            winner_score:3,
            loser_name:"Pokkegirl",
            loser_score:0
        },

        
        {
            winner_name:"Night_Hunter47",
            winner_score:3,
            loser_name:"IceE",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Pokkegirl",
            rival_wins: 1,
            rival_losses:1,
            recent_sets: [
                
                        {
                            winner_name:"Night_Hunter47",
                            winner_score:3,
                            loser_name:"Pokkegirl",
                            loser_score:0
                        },
                
                        
                    {
                        loser_name:"Night_Hunter47",
                        loser_score:3,
                        winner_name:"Pokkegirl",
                        winner_score:1
                    },
            
                    
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Chriugh",
            elo: 1201.1192968674368,
            region: "NA",
            slug: "user/3dc120df",
            confidence: 3,
            position: 188,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Chriugh",
            winner_score:3,
            loser_name:"Oguri Cap",
            loser_score:2
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Oguri Cap",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Chriugh",
                            winner_score:3,
                            loser_name:"Oguri Cap",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Hee-Homeboy",
            elo: 1200.236417363772,
            region: "NA",
            slug: "user/da9a49ee",
            confidence: 6,
            position: 189,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Hee-Homeboy",
            winner_score:3,
            loser_name:"DGF",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "DGF",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Hee-Homeboy",
                            winner_score:3,
                            loser_name:"DGF",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Hee-Homeboy",
                            winner_score:3,
                            loser_name:"DGF",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Darklight",
            elo: 1199.982898765631,
            region: "NA",
            slug: "user/416f7ec8",
            confidence: 3,
            position: 190,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Darklight",
            winner_score:3,
            loser_name:"Real Human",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Real Human",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Darklight",
                            winner_score:3,
                            loser_name:"Real Human",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Azor DC",
            elo: 1199.3113845455127,
            region: "NA",
            slug: "user/2bfab1f8",
            confidence: 4,
            position: 191,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Azor DC",
            winner_score:3,
            loser_name:"Taki",
            loser_score:0
        },

        
        {
            winner_name:"Azor DC",
            winner_score:3,
            loser_name:"JBC6382",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "JBC6382",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Azor DC",
                            winner_score:3,
                            loser_name:"JBC6382",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Into the wormhole,",
            elo: 1198.2089618699401,
            region: "UNK",
            slug: "user/083e6044",
            confidence: 3,
            position: 192,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Into the wormhole,",
            winner_score:3,
            loser_name:"Fluospace",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Fluospace",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Into the wormhole,",
                            winner_score:3,
                            loser_name:"Fluospace",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "DGF",
            elo: 1194.3012151645087,
            region: "NA",
            slug: "user/567c6499",
            confidence: 13,
            position: 193,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"DGF",
            winner_score:3,
            loser_name:"Lucy the Lamia",
            loser_score:0
        },

        
        {
            winner_name:"DGF",
            winner_score:3,
            loser_name:"EMP_Obama",
            loser_score:0
        },

        
        {
            winner_name:"DGF",
            winner_score:3,
            loser_name:"Blue Thunder",
            loser_score:2
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Blue Thunder",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"DGF",
                            winner_score:3,
                            loser_name:"Blue Thunder",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"DGF",
                            winner_score:3,
                            loser_name:"Blue Thunder",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Laquai",
            elo: 1192.3521594268013,
            region: "NA",
            slug: "user/80057efe",
            confidence: 4,
            position: 194,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Laquai",
            winner_score:3,
            loser_name:"avaunt",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "avaunt",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Laquai",
                            winner_score:3,
                            loser_name:"avaunt",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Real Human",
            elo: 1191.4467581276392,
            region: "NA",
            slug: "user/d0a2e213",
            confidence: 2,
            position: 195,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Real Human",
            winner_score:3,
            loser_name:"Mage",
            loser_score:2
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Mage",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Real Human",
                            winner_score:3,
                            loser_name:"Mage",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Joridy",
            elo: 1189.3380305963296,
            region: "ASIA",
            slug: "user/7f625bcc",
            confidence: 2,
            position: 196,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Joridy",
            winner_score:3,
            loser_name:"Zesaming",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Zesaming",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Joridy",
                            winner_score:3,
                            loser_name:"Zesaming",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Moscamulera",
            elo: 1187.6419515524578,
            region: "EU",
            slug: "user/a5e78a1c",
            confidence: 4,
            position: 197,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Moscamulera",
            winner_score:3,
            loser_name:"Zakirs",
            loser_score:2
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Zakirs",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Moscamulera",
                            winner_score:3,
                            loser_name:"Zakirs",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Moscamulera",
                            winner_score:3,
                            loser_name:"Zakirs",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "EleosStar",
            elo: 1186.9893735876165,
            region: "EU",
            slug: "user/66154fbe",
            confidence: 3,
            position: 198,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"EleosStar",
            winner_score:3,
            loser_name:"Crisis_Core",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Crisis_Core",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"EleosStar",
                            winner_score:3,
                            loser_name:"Crisis_Core",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Swag and Watch",
            elo: 1185.5036202033516,
            region: "NA",
            slug: "user/11736757",
            confidence: 8,
            position: 199,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Swag and Watch",
            winner_score:3,
            loser_name:"Chicken Fish",
            loser_score:2
        },

        
        {
            winner_name:"Swag and Watch",
            winner_score:3,
            loser_name:"Tron_ultimate_XX",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Tron_ultimate_XX",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Swag and Watch",
                            winner_score:3,
                            loser_name:"Tron_ultimate_XX",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Swag and Watch",
                            winner_score:3,
                            loser_name:"Tron_ultimate_XX",
                            loser_score:0
                        },
                
                        
            ]
            },

            
            {
            rival_name: "Chicken Fish",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Swag and Watch",
                            winner_score:3,
                            loser_name:"Chicken Fish",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Swag and Watch",
                            winner_score:3,
                            loser_name:"Chicken Fish",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Speeze",
            elo: 1181.3036418458516,
            region: "NA",
            slug: "user/e3f7ad75",
            confidence: 6,
            position: 200,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Speeze",
            winner_score:3,
            loser_name:"Lalo",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Lalo",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Speeze",
                            winner_score:3,
                            loser_name:"Lalo",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Speeze",
                            winner_score:3,
                            loser_name:"Lalo",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Sovereign",
            elo: 1178.8917970142904,
            region: "NA",
            slug: "user/bf9fe465",
            confidence: 3,
            position: 201,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Sovereign",
            winner_score:3,
            loser_name:"KyonHB",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "KyonHB",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Sovereign",
                            winner_score:3,
                            loser_name:"KyonHB",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Wear-Tear-Rust",
            elo: 1177.8620947587528,
            region: "NA",
            slug: "user/31112584",
            confidence: 3,
            position: 202,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Wear-Tear-Rust",
            winner_score:3,
            loser_name:"Sovereign",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Sovereign",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Wear-Tear-Rust",
                            winner_score:3,
                            loser_name:"Sovereign",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Drewtwo",
            elo: 1175.8582386574253,
            region: "NA",
            slug: "user/3c1de75f",
            confidence: 3,
            position: 203,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Drewtwo",
            winner_score:3,
            loser_name:"Lil_Ernie",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Lil_Ernie",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Drewtwo",
                            winner_score:3,
                            loser_name:"Lil_Ernie",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "YUKARIMETA",
            elo: 1175.4303453254502,
            region: "NA",
            slug: "user/9a951dfd",
            confidence: 7,
            position: 204,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"YUKARIMETA",
            winner_score:3,
            loser_name:"LuckyNaegi",
            loser_score:2
        },

        
        {
            winner_name:"YUKARIMETA",
            winner_score:3,
            loser_name:"TheGrizzwald",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "LuckyNaegi",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"YUKARIMETA",
                            winner_score:3,
                            loser_name:"LuckyNaegi",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "FGCConex",
            elo: 1175.0686630014902,
            region: "NA",
            slug: "user/fbefc4eb",
            confidence: 6,
            position: 205,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"FGCConex",
            winner_score:3,
            loser_name:"Shyoshiguy",
            loser_score:-1
        },

        
        {
            winner_name:"FGCConex",
            winner_score:3,
            loser_name:"Zarlet",
            loser_score:1
        },

        
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Shadow Joulton",
            elo: 1170.638310289744,
            region: "UNK",
            slug: "user/3280cc9d",
            confidence: 3,
            position: 206,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Shadow Joulton",
            winner_score:3,
            loser_name:"Fish Liquor",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Fish Liquor",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Shadow Joulton",
                            winner_score:3,
                            loser_name:"Fish Liquor",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Trickster?",
            elo: 1169.7651246384573,
            region: "NA",
            slug: "user/84628656",
            confidence: 3,
            position: 207,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Trickster?",
            winner_score:3,
            loser_name:"Yanase Koi",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Yanase Koi",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Trickster?",
                            winner_score:3,
                            loser_name:"Yanase Koi",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Takahiro",
            elo: 1165.8475235968763,
            region: "NA",
            slug: "user/1aa33ba7",
            confidence: 3,
            position: 208,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Takahiro",
            winner_score:3,
            loser_name:"ZuBooks",
            loser_score:2
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "ZuBooks",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Takahiro",
                            winner_score:3,
                            loser_name:"ZuBooks",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "BeanutButterBud",
            elo: 1165.6557429413388,
            region: "NA",
            slug: "user/88d57280",
            confidence: 6,
            position: 209,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"BeanutButterBud",
            winner_score:3,
            loser_name:"Konk",
            loser_score:0
        },

        
        {
            winner_name:"BeanutButterBud",
            winner_score:3,
            loser_name:"Renna",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Renna",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"BeanutButterBud",
                            winner_score:3,
                            loser_name:"Renna",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Sora",
            elo: 1156.551911436103,
            region: "NA",
            slug: "user/8b5441d9",
            confidence: 10,
            position: 210,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Sora",
            winner_score:3,
            loser_name:"Patneko",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Patneko",
            rival_wins: 5,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Sora",
                            winner_score:3,
                            loser_name:"Patneko",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Sora",
                            winner_score:3,
                            loser_name:"Patneko",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Sora",
                            winner_score:3,
                            loser_name:"Patneko",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "PhilSchwifty",
            elo: 1156.0328420017313,
            region: "NA",
            slug: "user/c1562482",
            confidence: 3,
            position: 211,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"PhilSchwifty",
            winner_score:3,
            loser_name:"Cytosine",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Cytosine",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"PhilSchwifty",
                            winner_score:3,
                            loser_name:"Cytosine",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Chicken Fish",
            elo: 1155.5904938295985,
            region: "EU",
            slug: "user/dbfd16f6",
            confidence: 9,
            position: 212,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Chicken Fish",
            winner_score:3,
            loser_name:"Occurring Gap",
            loser_score:2
        },

        
        {
            winner_name:"Chicken Fish",
            winner_score:3,
            loser_name:"LilSoonerFanInMO",
            loser_score:2
        },

        
        {
            winner_name:"Chicken Fish",
            winner_score:3,
            loser_name:"jak_d_ripr",
            loser_score:2
        },

        
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Donpi",
            elo: 1152.2328050628716,
            region: "EU",
            slug: "user/fbcc0f46",
            confidence: 3,
            position: 213,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Donpi",
            winner_score:3,
            loser_name:"Panda Yeux",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Panda Yeux",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Donpi",
                            winner_score:3,
                            loser_name:"Panda Yeux",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "JrJam",
            elo: 1144.4455556284677,
            region: "NA",
            slug: "user/21423639",
            confidence: 3,
            position: 214,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"JrJam",
            winner_score:3,
            loser_name:"Primecore28",
            loser_score:2
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Primecore28",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"JrJam",
                            winner_score:3,
                            loser_name:"Primecore28",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Crisis_Core",
            elo: 1143.8823892722016,
            region: "EU",
            slug: "user/506a3c77",
            confidence: 3,
            position: 215,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Crisis_Core",
            winner_score:3,
            loser_name:"ColdMill",
            loser_score:2
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "ColdMill",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Crisis_Core",
                            winner_score:3,
                            loser_name:"ColdMill",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Iris",
            elo: 1143.629995901265,
            region: "NA",
            slug: "user/e66fed6c",
            confidence: 6,
            position: 216,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Iris",
            winner_score:3,
            loser_name:"Lupin X",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Lupin X",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Iris",
                            winner_score:3,
                            loser_name:"Lupin X",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Iris",
                            winner_score:3,
                            loser_name:"Lupin X",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "iDeeKay",
            elo: 1143.1288500119665,
            region: "OCE",
            slug: "user/5ee90cc1",
            confidence: 3,
            position: 217,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"iDeeKay",
            winner_score:3,
            loser_name:"Chalorcane",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Chalorcane",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"iDeeKay",
                            winner_score:3,
                            loser_name:"Chalorcane",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Eternum",
            elo: 1138.9212317414217,
            region: "NA",
            slug: "user/d52c923c",
            confidence: 4,
            position: 218,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Eternum",
            winner_score:3,
            loser_name:"Lalo",
            loser_score:2
        },

        
        {
            winner_name:"Eternum",
            winner_score:3,
            loser_name:"Arkanjin",
            loser_score:2
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Lalo",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Eternum",
                            winner_score:3,
                            loser_name:"Lalo",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Garuga",
            elo: 1137.7380411339936,
            region: "OCE",
            slug: "user/9743e9a4",
            confidence: 3,
            position: 219,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Garuga",
            winner_score:3,
            loser_name:"Teal",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Teal",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Garuga",
                            winner_score:3,
                            loser_name:"Teal",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Mehkifan",
            elo: 1135.66868626659,
            region: "NA",
            slug: "user/fd95e81e",
            confidence: 8,
            position: 220,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Mehkifan",
            winner_score:3,
            loser_name:"TheGrizzwald",
            loser_score:0
        },

        
        {
            winner_name:"Mehkifan",
            winner_score:3,
            loser_name:"Chriswill1984",
            loser_score:1
        },

        
        {
            winner_name:"Mehkifan",
            winner_score:3,
            loser_name:"Chriswill1984",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Chriswill1984",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Mehkifan",
                            winner_score:3,
                            loser_name:"Chriswill1984",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Mehkifan",
                            winner_score:3,
                            loser_name:"Chriswill1984",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "BALLxZA",
            elo: 1133.5150965837927,
            region: "ASIA",
            slug: "user/c1b22919",
            confidence: 2,
            position: 221,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"BALLxZA",
            winner_score:3,
            loser_name:"Nice|Night|",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Nice|Night|",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"BALLxZA",
                            winner_score:3,
                            loser_name:"Nice|Night|",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Garryth",
            elo: 1132.5440293828399,
            region: "UNK",
            slug: "user/224be1e3",
            confidence: 3,
            position: 222,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Garryth",
            winner_score:3,
            loser_name:"PhilSchwifty",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "PhilSchwifty",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Garryth",
                            winner_score:3,
                            loser_name:"PhilSchwifty",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Zakirs",
            elo: 1132.3414071330335,
            region: "EU",
            slug: "user/c574e40c",
            confidence: 4,
            position: 223,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Zakirs",
            winner_score:3,
            loser_name:"MrZeim",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "MrZeim",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Zakirs",
                            winner_score:3,
                            loser_name:"MrZeim",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Zakirs",
                            winner_score:3,
                            loser_name:"MrZeim",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Monomin",
            elo: 1130.8907434907358,
            region: "ASIA",
            slug: "user/dec4d91c",
            confidence: 1,
            position: 224,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "V.S.ShangaiAliceUwUOwO",
            elo: 1119.4144693854046,
            region: "EU",
            slug: "user/00d3b365",
            confidence: 6,
            position: 225,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"V.S.ShangaiAliceUwUOwO",
            winner_score:3,
            loser_name:"AMSE",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "AMSE",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"V.S.ShangaiAliceUwUOwO",
                            winner_score:3,
                            loser_name:"AMSE",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"V.S.ShangaiAliceUwUOwO",
                            winner_score:3,
                            loser_name:"AMSE",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Stars",
            elo: 1118.2645562126772,
            region: "NA",
            slug: "user/542c1448",
            confidence: 3,
            position: 226,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Stars",
            winner_score:3,
            loser_name:"Vaporish",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Vaporish",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Stars",
                            winner_score:3,
                            loser_name:"Vaporish",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Haji",
            elo: 1118.192465697146,
            region: "NA",
            slug: "user/f6448670",
            confidence: 4,
            position: 227,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Haji",
            winner_score:3,
            loser_name:"Richi the Moon",
            loser_score:0
        },

        
        {
            winner_name:"Haji",
            winner_score:3,
            loser_name:"AlexNomas",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Richi the Moon",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Haji",
                            winner_score:3,
                            loser_name:"Richi the Moon",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "RavenCaol",
            elo: 1117.3240596812232,
            region: "UNK",
            slug: "user/bf47b7d7",
            confidence: 3,
            position: 228,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"RavenCaol",
            winner_score:3,
            loser_name:"EnnisHam",
            loser_score:2
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "EnnisHam",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"RavenCaol",
                            winner_score:3,
                            loser_name:"EnnisHam",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Cheerustre",
            elo: 1113.999000254971,
            region: "NA",
            slug: "user/7f275363",
            confidence: 6,
            position: 229,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Cheerustre",
            winner_score:3,
            loser_name:"Swag and Watch",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Swag and Watch",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Cheerustre",
                            winner_score:3,
                            loser_name:"Swag and Watch",
                            loser_score:1
                        },
                
                        
                        {
                            winner_name:"Cheerustre",
                            winner_score:3,
                            loser_name:"Swag and Watch",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Test",
            elo: 1112.0885907882946,
            region: "NA",
            slug: "user/49643a92",
            confidence: 3,
            position: 230,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Test",
            winner_score:3,
            loser_name:"Jayckqup",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Jayckqup",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Test",
                            winner_score:3,
                            loser_name:"Jayckqup",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Seventh Child",
            elo: 1111.5114876782995,
            region: "OCE",
            slug: "user/d80beb64",
            confidence: 3,
            position: 231,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Seventh Child",
            winner_score:3,
            loser_name:"Eccentric_Thistle",
            loser_score:2
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Eccentric_Thistle",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Seventh Child",
                            winner_score:3,
                            loser_name:"Eccentric_Thistle",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "LilSoonerFanInMO",
            elo: 1111.4213818398373,
            region: "NA",
            slug: "user/6c0bad01",
            confidence: 9,
            position: 232,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"LilSoonerFanInMO",
            winner_score:3,
            loser_name:"jak_d_ripr",
            loser_score:0
        },

        
        {
            winner_name:"LilSoonerFanInMO",
            winner_score:3,
            loser_name:"jak_d_ripr",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "jak_d_ripr",
            rival_wins: 3,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"LilSoonerFanInMO",
                            winner_score:3,
                            loser_name:"jak_d_ripr",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"LilSoonerFanInMO",
                            winner_score:3,
                            loser_name:"jak_d_ripr",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"LilSoonerFanInMO",
                            winner_score:3,
                            loser_name:"jak_d_ripr",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Vurger",
            elo: 1110.3829185699046,
            region: "NA",
            slug: "user/72d44357",
            confidence: 2,
            position: 233,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "CocoJudgesYou",
            elo: 1108.4711292632476,
            region: "NA",
            slug: "user/c879ce4d",
            confidence: 6,
            position: 234,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"CocoJudgesYou",
            winner_score:3,
            loser_name:"Mecha",
            loser_score:0
        },

        
        {
            winner_name:"CocoJudgesYou",
            winner_score:3,
            loser_name:"WooperTM",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "WooperTM",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"CocoJudgesYou",
                            winner_score:3,
                            loser_name:"WooperTM",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Midboss",
            elo: 1107.334451038077,
            region: "NA",
            slug: "user/f2e6f8ac",
            confidence: 3,
            position: 235,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Midboss",
            winner_score:3,
            loser_name:"KyonHB",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "KyonHB",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Midboss",
                            winner_score:3,
                            loser_name:"KyonHB",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Colossus",
            elo: 1104.5236012598264,
            region: "NA",
            slug: "user/4ec8ccc0",
            confidence: 3,
            position: 236,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Colossus",
            winner_score:3,
            loser_name:"The Esquire",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "The Esquire",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Colossus",
                            winner_score:3,
                            loser_name:"The Esquire",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "tdog_93",
            elo: 1103.9825491189426,
            region: "NA",
            slug: "user/9e860dfb",
            confidence: 1,
            position: 237,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Yanase Koi",
            elo: 1103.5444159499393,
            region: "NA",
            slug: "user/d0181ec4",
            confidence: 8,
            position: 238,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Yanase Koi",
            winner_score:3,
            loser_name:"YUKARIMETA",
            loser_score:2
        },

        
        {
            winner_name:"Yanase Koi",
            winner_score:3,
            loser_name:"Patneko",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Patneko",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Yanase Koi",
                            winner_score:3,
                            loser_name:"Patneko",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "The Esquire",
            elo: 1103.5178139969933,
            region: "NA",
            slug: "user/166e4773",
            confidence: 3,
            position: 239,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"The Esquire",
            winner_score:3,
            loser_name:"Tack7800",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Tack7800",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"The Esquire",
                            winner_score:3,
                            loser_name:"Tack7800",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Lalo",
            elo: 1101.9126877241015,
            region: "NA",
            slug: "user/3835e240",
            confidence: 7,
            position: 240,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Lalo",
            winner_score:3,
            loser_name:"MetalBlurS",
            loser_score:2
        },

        
        {
            winner_name:"Lalo",
            winner_score:3,
            loser_name:"NsGamer",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "NsGamer",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Lalo",
                            winner_score:3,
                            loser_name:"NsGamer",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Lalo",
                            winner_score:3,
                            loser_name:"NsGamer",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Basil_Underscore",
            elo: 1101.5834040418529,
            region: "NA",
            slug: "user/53028014",
            confidence: 2,
            position: 241,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Forgoten",
            elo: 1100.6793234883896,
            region: "NA",
            slug: "user/d60ab447",
            confidence: 16,
            position: 242,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Forgoten",
            winner_score:3,
            loser_name:"Haji",
            loser_score:1
        },

        
        {
            winner_name:"Forgoten",
            winner_score:3,
            loser_name:"Arvald",
            loser_score:0
        },

        
        {
            winner_name:"Forgoten",
            winner_score:3,
            loser_name:"GoetiaGC",
            loser_score:0
        },

        
        {
            winner_name:"Forgoten",
            winner_score:3,
            loser_name:"Garumb",
            loser_score:0
        },

        
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "coolcalmsam",
            elo: 1099.4784826481696,
            region: "UNK",
            slug: "user/5ad1dd20",
            confidence: 5,
            position: 243,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Arvald",
            elo: 1098.9288538245269,
            region: "NA",
            slug: "user/b3740aa8",
            confidence: 7,
            position: 244,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Arvald",
            winner_score:3,
            loser_name:"Richi the Moon",
            loser_score:0
        },

        
        {
            winner_name:"Arvald",
            winner_score:3,
            loser_name:"AlexNomas",
            loser_score:0
        },

        
        {
            winner_name:"Arvald",
            winner_score:3,
            loser_name:"AlexNomas",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "AlexNomas",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Arvald",
                            winner_score:3,
                            loser_name:"AlexNomas",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"Arvald",
                            winner_score:3,
                            loser_name:"AlexNomas",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Poogen",
            elo: 1098.2264908659988,
            region: "EU",
            slug: "user/074204cf",
            confidence: 3,
            position: 245,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Poogen",
            winner_score:3,
            loser_name:"Norrin Radd",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Norrin Radd",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Poogen",
                            winner_score:3,
                            loser_name:"Norrin Radd",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "PHI",
            elo: 1097.4936895889773,
            region: "ASIA",
            slug: "user/c126dc36",
            confidence: 1,
            position: 246,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Shoji",
            elo: 1096.4308726010222,
            region: "NA",
            slug: "user/dc7ae033",
            confidence: 1,
            position: 247,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "DanteRebellionX",
            elo: 1095.197858380431,
            region: "NA",
            slug: "user/a26b48ff",
            confidence: 6,
            position: 248,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"DanteRebellionX",
            winner_score:3,
            loser_name:"CharizardX",
            loser_score:1
        },

        
        {
            winner_name:"DanteRebellionX",
            winner_score:3,
            loser_name:"jak_d_ripr",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "CharizardX",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"DanteRebellionX",
                            winner_score:3,
                            loser_name:"CharizardX",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Luff",
            elo: 1093.743616088998,
            region: "NA",
            slug: "user/5e00823d",
            confidence: 2,
            position: 249,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "GoetiaGC",
            elo: 1083.106486471965,
            region: "NA",
            slug: "user/303576d6",
            confidence: 6,
            position: 250,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"GoetiaGC",
            winner_score:3,
            loser_name:"Arvald",
            loser_score:2
        },

        
        {
            winner_name:"GoetiaGC",
            winner_score:3,
            loser_name:"Garumb",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Arvald",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"GoetiaGC",
                            winner_score:3,
                            loser_name:"Arvald",
                            loser_score:2
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "SABER",
            elo: 1081.4669320994428,
            region: "UNK",
            slug: "user/2955cbd9",
            confidence: 3,
            position: 251,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"SABER",
            winner_score:3,
            loser_name:"Pikmin",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Pikmin",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"SABER",
                            winner_score:3,
                            loser_name:"Pikmin",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "GooeyLagoon",
            elo: 1080.8315972856728,
            region: "NA",
            slug: "user/30406b52",
            confidence: 2,
            position: 252,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Zagorsek",
            elo: 1080.4726057066644,
            region: "NA",
            slug: "user/bd9ed189",
            confidence: 3,
            position: 253,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Zagorsek",
            winner_score:3,
            loser_name:"Foam Root",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Foam Root",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Zagorsek",
                            winner_score:3,
                            loser_name:"Foam Root",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Zarlet",
            elo: 1077.4453216934671,
            region: "NA",
            slug: "user/f7d2e818",
            confidence: 12,
            position: 254,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Zarlet",
            winner_score:3,
            loser_name:"Duel",
            loser_score:2
        },

        
        {
            winner_name:"Zarlet",
            winner_score:3,
            loser_name:"Duel",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Duel",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Zarlet",
                            winner_score:3,
                            loser_name:"Duel",
                            loser_score:2
                        },
                
                        
                        {
                            winner_name:"Zarlet",
                            winner_score:3,
                            loser_name:"Duel",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Lant",
            elo: 1074.7322120398715,
            region: "NA",
            slug: "user/d59b652b",
            confidence: 2,
            position: 255,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Pillowtalk",
            elo: 1068.7005095625232,
            region: "NA",
            slug: "user/db8a585a",
            confidence: 2,
            position: 256,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Samael",
            elo: 1064.6363296412562,
            region: "NA",
            slug: "user/c1665a3e",
            confidence: 2,
            position: 257,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "FLIPPIN OUT",
            elo: 1062.9745795129302,
            region: "NA",
            slug: "user/febc6ee3",
            confidence: 2,
            position: 258,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Sonickick",
            elo: 1061.199842322289,
            region: "NA",
            slug: "user/618804cf",
            confidence: 2,
            position: 259,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "ghostlymilk13",
            elo: 1059.6524673005242,
            region: "NA",
            slug: "user/a2e111cc",
            confidence: 2,
            position: 260,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Pokkegirl",
            elo: 1058.3733026262948,
            region: "NA",
            slug: "user/44156114",
            confidence: 5,
            position: 261,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Pokkegirl",
            winner_score:3,
            loser_name:"Night_Hunter47",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Night_Hunter47",
            rival_wins: 1,
            rival_losses:1,
            recent_sets: [
                
                    {
                        loser_name:"Pokkegirl",
                        loser_score:3,
                        winner_name:"Night_Hunter47",
                        winner_score:0
                    },
            
                    
                        {
                            winner_name:"Pokkegirl",
                            winner_score:3,
                            loser_name:"Night_Hunter47",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Troggz93",
            elo: 1050.1504700896603,
            region: "NA",
            slug: "user/7b5a423d",
            confidence: 5,
            position: 262,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "fancytuna",
            elo: 1047.370142375722,
            region: "NA",
            slug: "user/e6362858",
            confidence: 1,
            position: 263,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Eccentric_Thistle",
            elo: 1047.0188531940223,
            region: "OCE",
            slug: "user/8560f933",
            confidence: 5,
            position: 264,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Eccentric_Thistle",
            winner_score:3,
            loser_name:"Keanu",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Keanu",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Eccentric_Thistle",
                            winner_score:3,
                            loser_name:"Keanu",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Mookeh",
            elo: 1036.1962627966643,
            region: "UNK",
            slug: "user/dc4ad8b8",
            confidence: 2,
            position: 265,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Reapers Ruling Rat",
            elo: 1035.158159858816,
            region: "NA",
            slug: "user/fcc41777",
            confidence: 7,
            position: 266,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Reapers Ruling Rat",
            winner_score:3,
            loser_name:"YUKARIMETA",
            loser_score:0
        },

        
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Mr. Fuzz",
            elo: 1032.9388658494283,
            region: "NA",
            slug: "user/e7095708",
            confidence: 1,
            position: 267,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "JonySSJ4",
            elo: 1031.454497886439,
            region: "EU",
            slug: "user/9c2617d3",
            confidence: 2,
            position: 268,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "talking_chicken",
            elo: 1027.5516110668932,
            region: "NA",
            slug: "user/769fd72b",
            confidence: 2,
            position: 269,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Norrin Radd",
            elo: 1026.1521575852687,
            region: "EU",
            slug: "user/62b0c821",
            confidence: 3,
            position: 270,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Norrin Radd",
            winner_score:3,
            loser_name:"IdontKnowMyName",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "IdontKnowMyName",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Norrin Radd",
                            winner_score:3,
                            loser_name:"IdontKnowMyName",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Scrappy Sensei",
            elo: 1025.2722920088472,
            region: "NA",
            slug: "user/49dfa850",
            confidence: 10,
            position: 271,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Scrappy Sensei",
            winner_score:3,
            loser_name:"serraph",
            loser_score:0
        },

        
        {
            winner_name:"Scrappy Sensei",
            winner_score:3,
            loser_name:"WooperTM",
            loser_score:0
        },

        
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Moose",
            elo: 1025.1004129016321,
            region: "NA",
            slug: "user/7c2711a3",
            confidence: 5,
            position: 272,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Moose",
            winner_score:3,
            loser_name:"Stars",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Stars",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Moose",
                            winner_score:3,
                            loser_name:"Stars",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Babel",
            elo: 1024.0590040303782,
            region: "NA",
            slug: "user/61365b1a",
            confidence: 2,
            position: 273,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Jazzcuzzi",
            elo: 1023.9977869084363,
            region: "NA",
            slug: "user/3326c44c",
            confidence: 2,
            position: 274,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Snackcakes",
            elo: 1022.6117891124362,
            region: "NA",
            slug: "user/2a85e43f",
            confidence: 4,
            position: 275,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Ruby Slinger",
            elo: 1020.5671503629594,
            region: "NA",
            slug: "user/196a9e35",
            confidence: 2,
            position: 276,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "CharizardX",
            elo: 1016.4379492823007,
            region: "NA",
            slug: "user/0948b393",
            confidence: 3,
            position: 277,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"CharizardX",
            winner_score:3,
            loser_name:"Lalo",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Lalo",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"CharizardX",
                            winner_score:3,
                            loser_name:"Lalo",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "TvError",
            elo: 1016.0355799792873,
            region: "EU",
            slug: "user/870a084e",
            confidence: 2,
            position: 278,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "AMSE",
            elo: 1012.9514308754237,
            region: "EU",
            slug: "user/98003d7c",
            confidence: 6,
            position: 279,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"AMSE",
            winner_score:3,
            loser_name:"Spmono",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Spmono",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"AMSE",
                            winner_score:3,
                            loser_name:"Spmono",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"AMSE",
                            winner_score:3,
                            loser_name:"Spmono",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Makoche",
            elo: 1011.6857673371168,
            region: "EU",
            slug: "user/036e9ab7",
            confidence: 3,
            position: 280,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Makoche",
            winner_score:3,
            loser_name:"Artoria Nobunaga",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Artoria Nobunaga",
            rival_wins: 1,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"Makoche",
                            winner_score:3,
                            loser_name:"Artoria Nobunaga",
                            loser_score:1
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Miss__Nightingale",
            elo: 1008.2853776273898,
            region: "NA",
            slug: "user/0612696e",
            confidence: 2,
            position: 281,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Sompursone",
            elo: 1008.1794741195671,
            region: "NA",
            slug: "user/6a67672a",
            confidence: 2,
            position: 282,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "sanrihoe",
            elo: 1007.9012350521512,
            region: "EU",
            slug: "user/52a89c65",
            confidence: 2,
            position: 283,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "luckidyne",
            elo: 1007.4936182867871,
            region: "UNK",
            slug: "user/13f24174",
            confidence: 2,
            position: 284,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Hero M#",
            elo: 1003.9085023486591,
            region: "NA",
            slug: "user/d405cd37",
            confidence: 4,
            position: 285,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Ingravitto",
            elo: 1003.4024734327879,
            region: "EU",
            slug: "user/145d8947",
            confidence: 2,
            position: 286,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "SilverTabby",
            elo: 1001.4583245196177,
            region: "NA",
            slug: "user/8c1715f1",
            confidence: 2,
            position: 287,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "jak_d_ripr",
            elo: 994.7343376802053,
            region: "NA",
            slug: "user/0827c2d3",
            confidence: 11,
            position: 288,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"jak_d_ripr",
            winner_score:3,
            loser_name:"LILBOWT",
            loser_score:0
        },

        
        {
            winner_name:"jak_d_ripr",
            winner_score:3,
            loser_name:"DubKun",
            loser_score:0
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "DubKun",
            rival_wins: 2,
            rival_losses:0,
            recent_sets: [
                
                        {
                            winner_name:"jak_d_ripr",
                            winner_score:3,
                            loser_name:"DubKun",
                            loser_score:0
                        },
                
                        
                        {
                            winner_name:"jak_d_ripr",
                            winner_score:3,
                            loser_name:"DubKun",
                            loser_score:0
                        },
                
                        
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Link Pendrago",
            elo: 993.7035780511176,
            region: "NA",
            slug: "user/90df00fa",
            confidence: 4,
            position: 289,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Manow",
            elo: 988.699861198813,
            region: "ASIA",
            slug: "user/0269e4c9",
            confidence: 1,
            position: 290,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Chopsuey",
            elo: 988.3829614170827,
            region: "NA",
            slug: "user/5e94fdfd",
            confidence: 14,
            position: 291,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "L1",
            elo: 988.1023070871454,
            region: "ASIA",
            slug: "user/8337f031",
            confidence: 1,
            position: 292,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "MH Rox",
            elo: 986.3502116025925,
            region: "NA",
            slug: "user/7a992013",
            confidence: 2,
            position: 293,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "PlutOh",
            elo: 985.5593694535568,
            region: "NA",
            slug: "user/c72360b0",
            confidence: 2,
            position: 294,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Sturmfresser",
            elo: 984.5364856435718,
            region: "UNK",
            slug: "user/1c7ede55",
            confidence: 5,
            position: 295,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Sturmfresser",
            winner_score:3,
            loser_name:"Tron_ultimate_XX",
            loser_score:0
        },

        
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "pdhewitt",
            elo: 984.0709254631156,
            region: "NA",
            slug: "user/6f730045",
            confidence: 2,
            position: 296,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "OtaNick",
            elo: 980.3817438898045,
            region: "EU",
            slug: "user/010c68cf",
            confidence: 2,
            position: 297,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "HeyItsAmber99",
            elo: 980.3328939191756,
            region: "NA",
            slug: "user/433db665",
            confidence: 2,
            position: 298,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "GamingWarthog",
            elo: 978.9307688358188,
            region: "NA",
            slug: "user/4387cc66",
            confidence: 2,
            position: 299,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Teal",
            elo: 978.0025731211094,
            region: "OCE",
            slug: "user/5df8b159",
            confidence: 2,
            position: 300,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Lil_Ernie",
            elo: 976.1934469684379,
            region: "NA",
            slug: "user/ff3b91d4",
            confidence: 1,
            position: 301,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Matau32",
            elo: 973.4045882018645,
            region: "UNK",
            slug: "user/62835d94",
            confidence: 4,
            position: 302,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Spyder_306",
            elo: 972.930275792576,
            region: "NA",
            slug: "user/d308c688",
            confidence: 4,
            position: 303,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Zamurai Cris",
            elo: 972.9094014119822,
            region: "NA",
            slug: "user/3bbfaf54",
            confidence: 4,
            position: 304,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Shihouin_FGC",
            elo: 972.1984004586202,
            region: "NA",
            slug: "user/7582e6f9",
            confidence: 2,
            position: 305,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Konk",
            elo: 969.4259193440093,
            region: "NA",
            slug: "user/63a6f7e9",
            confidence: 2,
            position: 306,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Raranrorn",
            elo: 968.2879781672087,
            region: "ASIA",
            slug: "user/daaac772",
            confidence: 1,
            position: 307,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "avaunt",
            elo: 963.4392018425269,
            region: "NA",
            slug: "user/796a78af",
            confidence: 4,
            position: 308,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Weebmaru",
            elo: 961.7396858733655,
            region: "ASIA",
            slug: "user/782cc87f",
            confidence: 1,
            position: 309,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "HyperDarkAwesome",
            elo: 959.4717900830799,
            region: "NA",
            slug: "user/852f6d5d",
            confidence: 2,
            position: 310,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Patneko",
            elo: 953.0092791345378,
            region: "NA",
            slug: "user/01913282",
            confidence: 18,
            position: 311,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Patneko",
            winner_score:3,
            loser_name:"Oguri Cap",
            loser_score:2
        },

        
        {
            winner_name:"Patneko",
            winner_score:3,
            loser_name:"Rodimus Prime",
            loser_score:1
        },

        
                ],
                rivals: [
                    
            {
            rival_name: "Oguri Cap",
            rival_wins: 1,
            rival_losses:1,
            recent_sets: [
                
                        {
                            winner_name:"Patneko",
                            winner_score:3,
                            loser_name:"Oguri Cap",
                            loser_score:2
                        },
                
                        
                    {
                        loser_name:"Patneko",
                        loser_score:3,
                        winner_name:"Oguri Cap",
                        winner_score:1
                    },
            
                    
            ]
            },

            
                ]
            }
        },

    
        {
            username: "Primecore28",
            elo: 952.1865047597882,
            region: "NA",
            slug: "user/d79f1d24",
            confidence: 2,
            position: 312,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Yexrobd",
            elo: 951.5903274981711,
            region: "NA",
            slug: "user/db009a46",
            confidence: 2,
            position: 313,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Greatmario64",
            elo: 948.743145113916,
            region: "NA",
            slug: "user/a25e81b9",
            confidence: 2,
            position: 314,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Cytosine",
            elo: 944.5946132475085,
            region: "NA",
            slug: "user/0a3458f5",
            confidence: 4,
            position: 315,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Fluospace",
            elo: 943.3641055598927,
            region: "EU",
            slug: "user/db40fd2a",
            confidence: 2,
            position: 316,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Shin Winters",
            elo: 943.2711870206446,
            region: "NA",
            slug: "user/cce78c7b",
            confidence: 2,
            position: 317,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Zesaming",
            elo: 942.4729341345928,
            region: "UNK",
            slug: "user/7c5aa4d0",
            confidence: 1,
            position: 318,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "DuckiePlz",
            elo: 940.4795195343876,
            region: "NA",
            slug: "user/76321e51",
            confidence: 2,
            position: 319,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "XJ-9",
            elo: 939.7240111874862,
            region: "NA",
            slug: "user/c5542724",
            confidence: 1,
            position: 320,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Keanu",
            elo: 937.1757728832946,
            region: "OCE",
            slug: "user/dd17975a",
            confidence: 2,
            position: 321,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Redlykerozes",
            elo: 934.1178564835392,
            region: "NA",
            slug: "user/fe498354",
            confidence: 2,
            position: 322,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "IceE",
            elo: 933.5622058308953,
            region: "NA",
            slug: "user/dc8ff2b3",
            confidence: 4,
            position: 323,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Mage",
            elo: 932.5629145690693,
            region: "NA",
            slug: "user/42a31717",
            confidence: 2,
            position: 324,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Arkanjin",
            elo: 930.393498453853,
            region: "NA",
            slug: "user/5368fadd",
            confidence: 2,
            position: 325,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Jayckqup",
            elo: 930.1318708802447,
            region: "EU",
            slug: "user/dee47cbf",
            confidence: 2,
            position: 326,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "ShikaTheRock!",
            elo: 925.7251730803129,
            region: "EU",
            slug: "user/02330e44",
            confidence: 2,
            position: 327,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "EnnisHam",
            elo: 919.5216421981096,
            region: "NA",
            slug: "user/6a94305f",
            confidence: 2,
            position: 328,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "IdontKnowMyName",
            elo: 914.9604715165826,
            region: "EU",
            slug: "user/58054db8",
            confidence: 2,
            position: 329,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "MisfitxPanda",
            elo: 912.015210605335,
            region: "NA",
            slug: "user/1140519e",
            confidence: 2,
            position: 330,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "MKQueazy",
            elo: 911.2139272001876,
            region: "NA",
            slug: "user/ed91b2fb",
            confidence: 2,
            position: 331,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "elpheltlovr",
            elo: 910.4994009768516,
            region: "NA",
            slug: "user/d6d6308d",
            confidence: 2,
            position: 332,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "ShadowMikey",
            elo: 908.5668683287317,
            region: "NA",
            slug: "user/7bbbd06f",
            confidence: 10,
            position: 333,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Rodimus Prime",
            elo: 907.7416068360326,
            region: "NA",
            slug: "user/821eef35",
            confidence: 17,
            position: 334,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Rodimus Prime",
            winner_score:3,
            loser_name:"Leafywashere2222",
            loser_score:2
        },

        
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "melody?",
            elo: 905.5095371048805,
            region: "NA",
            slug: "user/b4ee975c",
            confidence: 4,
            position: 335,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Tack7800",
            elo: 905.0328731313766,
            region: "NA",
            slug: "user/f129e65c",
            confidence: 2,
            position: 336,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Nice|Night|",
            elo: 903.2893729268774,
            region: "ASIA",
            slug: "user/7c5276e0",
            confidence: 1,
            position: 337,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Cow",
            elo: 900.9420133519151,
            region: "NA",
            slug: "user/27945744",
            confidence: 2,
            position: 338,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "YUKARIMETA",
            elo: 897.9108893971625,
            region: "NA",
            slug: "user/3a8a318e",
            confidence: 2,
            position: 339,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Vaporish",
            elo: 894.7091440417506,
            region: "NA",
            slug: "user/47f3b2e8",
            confidence: 2,
            position: 340,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Leafywashere2222",
            elo: 894.4657204631965,
            region: "NA",
            slug: "user/c0b61afd",
            confidence: 2,
            position: 341,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Renna",
            elo: 892.5303705633136,
            region: "NA",
            slug: "user/9fed2107",
            confidence: 2,
            position: 342,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Chalorcane",
            elo: 891.4979959029263,
            region: "OCE",
            slug: "user/1880d160",
            confidence: 2,
            position: 343,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Pikmin",
            elo: 891.2390430353746,
            region: "NA",
            slug: "user/7a9746a9",
            confidence: 2,
            position: 344,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Taki",
            elo: 889.0029041505787,
            region: "NA",
            slug: "user/11f397a2",
            confidence: 2,
            position: 345,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Tron_ultimate_XX",
            elo: 887.8313296625674,
            region: "EU",
            slug: "user/f1c9d121",
            confidence: 13,
            position: 346,
            player_info: {
                best_wins: [
                    
        {
            winner_name:"Tron_ultimate_XX",
            winner_score:3,
            loser_name:"Forgoten",
            loser_score:1
        },

        
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "EMP_Obama",
            elo: 886.510898557422,
            region: "NA",
            slug: "user/c37474ec",
            confidence: 2,
            position: 347,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "JBC6382",
            elo: 884.0184990346277,
            region: "UNK",
            slug: "user/f4951a0d",
            confidence: 2,
            position: 348,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Panda Yeux",
            elo: 883.849692689457,
            region: "EU",
            slug: "user/91034fee",
            confidence: 2,
            position: 349,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Sicras",
            elo: 883.6707670533741,
            region: "NA",
            slug: "user/8534adee",
            confidence: 2,
            position: 350,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Foam Root",
            elo: 878.7051112357149,
            region: "NA",
            slug: "user/1c53abf2",
            confidence: 2,
            position: 351,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "LILBOWT",
            elo: 878.2836947664114,
            region: "NA",
            slug: "user/041dbfc0",
            confidence: 2,
            position: 352,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Artoria Nobunaga",
            elo: 874.9736268235888,
            region: "JPN",
            slug: "user/61b6bcce",
            confidence: 2,
            position: 353,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "ZuBooks",
            elo: 874.5118018360922,
            region: "UNK",
            slug: "user/4e94d3fb",
            confidence: 2,
            position: 354,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Mecha",
            elo: 864.3233108632971,
            region: "NA",
            slug: "user/9a82fa41",
            confidence: 1,
            position: 355,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "KyonHB",
            elo: 861.6970466331146,
            region: "NA",
            slug: "user/ecdea93a",
            confidence: 2,
            position: 356,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Kentoki",
            elo: 857.1739585356244,
            region: "NA",
            slug: "user/1aecfdd1",
            confidence: 4,
            position: 357,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Lupin X",
            elo: 855.0012170341439,
            region: "NA",
            slug: "user/31dbf9e5",
            confidence: 2,
            position: 358,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Play Melty",
            elo: 850.7663114146419,
            region: "UNK",
            slug: "user/86702c6c",
            confidence: 2,
            position: 359,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "NsGamer",
            elo: 849.4591712774483,
            region: "NA",
            slug: "user/72788091",
            confidence: 2,
            position: 360,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "MrZeim",
            elo: 845.7235084345243,
            region: "EU",
            slug: "user/46f8e411",
            confidence: 2,
            position: 361,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "TheGrizzwald",
            elo: 844.6064639314156,
            region: "NA",
            slug: "user/13c9c8bf",
            confidence: 4,
            position: 362,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "DubKun",
            elo: 839.058676769286,
            region: "NA",
            slug: "user/9b2ca0f4",
            confidence: 2,
            position: 363,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Spmono",
            elo: 837.9289300710191,
            region: "EU",
            slug: "user/f998a026",
            confidence: 2,
            position: 364,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Tortree",
            elo: 832.4364830891731,
            region: "NA",
            slug: "user/91bb4fdd",
            confidence: 2,
            position: 365,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Duel",
            elo: 829.3571357352599,
            region: "UNK",
            slug: "user/de8a8b12",
            confidence: 2,
            position: 366,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Chriswill1984",
            elo: 825.2688937680691,
            region: "NA",
            slug: "user/33b0ac61",
            confidence: 3,
            position: 367,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Blue Thunder",
            elo: 816.0080406539469,
            region: "NA",
            slug: "user/88c8306b",
            confidence: 4,
            position: 368,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Richi the Moon",
            elo: 813.2880634383143,
            region: "NA",
            slug: "user/3927d758",
            confidence: 2,
            position: 369,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "AlexNomas",
            elo: 801.9592071989823,
            region: "NA",
            slug: "user/5f99ecad",
            confidence: 4,
            position: 370,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "serraph",
            elo: 799.8382670121662,
            region: "NA",
            slug: "user/dd7457dc",
            confidence: 2,
            position: 371,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "Garumb",
            elo: 797.0951569366745,
            region: "NA",
            slug: "user/00d0529e",
            confidence: 4,
            position: 372,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    
        {
            username: "WooperTM",
            elo: 731.5712775206599,
            region: "NA",
            slug: "user/8eb10c4d",
            confidence: 2,
            position: 373,
            player_info: {
                best_wins: [
                    
                ],
                rivals: [
                    
                ]
            }
        },

    

];
