use std::time::Duration;

use skillratings::glicko2::Glicko2Config;

pub const MAX_REQUESTS_PER_MINUTE:usize = 50;

pub const FULL_VALUE_GLICKO2_CONFIG:Glicko2Config = Glicko2Config { tau: 1.0, convergence_tolerance: 0.000_001 };
pub const HALF_VALUE_GLICKO2_CONFIG:Glicko2Config = Glicko2Config { tau: 0.5, convergence_tolerance: 0.000_001 };
pub const QUARTER_VALUE_GLICKO2_CONFIG:Glicko2Config = Glicko2Config { tau: 0.25, convergence_tolerance: 0.000_001 };

pub const STARTGG_WAIT_TIME:Duration = Duration::from_secs(60);


pub const STARTGG_URL:&'static str = "https://api.start.gg/gql/alpha";
pub const INDEX_HTML_PAGE:&'static str = "/home/Diya/Documents/GitHub/FateRank/startgg-interactions/index.html";

// Recent tournaments (within 3 months)
// Semi-recent tournaments (within 6 months)
// old tournaments (after 6 months)