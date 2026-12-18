import { useState} from 'react'
import { DATE_CREATED, rating_list, type TournamentSet, type UserEloHistory, type UserRatingItem } from './list'
import './App.css'

function App() {
  
    const [filtered_users,set_filtered_users] = useState<string[]>([]);
    const [inspect_user,set_inspect_user] = useState<string>("");
    // all,startgg or challonge
    // default startgg
    const [sorted_games,set_sorted_games] = useState<string>("start");
    let params = new URLSearchParams(document.location.search);
    
    let username = params.get("username");
    let i_user = params.get("inspect");

    if (inspect_user == "" && i_user) {
        set_inspect_user(i_user)
    }

    if (params.size != 0 && username)  {
        return (
            <PlayerStatsWindow username={username} />
        )
    }

    // console.log(filtered_users);


    return (
        <div className='w-full h-full absolute bg-gray-950 lg:p-4 overflow-scroll'>
            <a className='absolute left-0 top-0 text-white underline hidden lg:block' href='https://biggpiu.github.io'>
                By BIGG_PIU aka Worst T.O
            </a>
            <a className='absolute right-0 top-0 text-white underline hidden lg:block' href='https://biggpiu.github.io/FateRankChangelog'>
                Changelog
            </a>
            <div className='text-2xl text-white text-center mb-4'>
                FateRank v4.0.2
            </div>
            <div className='text-md text-white text-center '>
                THIS TOOL IS A WORK AND PROGRESS AND NOT 100% ACCURATE. PLEASE VERIFY RESULTS
            </div>
            <div className='text-sm text-white text-center mb-4'>
                Updated {DATE_CREATED}.
            </div>
            <textarea name="" id="" className='left-1/2 -translate-x-1/2 relative bg-white text-black lg:w-lg w-full h-32' placeholder='Filter by Slug or Username (Split by Newlines)' 
            onChange={(v) => {
                

                if (v.target.value.length == 0) {
                    let x:string[] = []

                    set_filtered_users(x)
                }
                else {
                    let x = v.target.value.split("\n");

                    for (let index = 0; index < x.length; index++) {
                        x[index] = x[index].replace("https://www.start.gg/","");
                        x[index] = x[index].toLowerCase();

                        console.log(x[index]);
                    }

                    set_filtered_users(x)
                }


            }} />
            
            {
                inspect_user.length != 0 ?
                (
                    <div className='w-full lg:w-1/2 h-fit text-white mt-10 relative left-1/2 -translate-x-1/2'>
                        <InspectUser user={inspect_user} set_sorted_game={set_sorted_games} sorted_game={sorted_games}/>
                    </div>
                )
                :
                (
                    <div className='w-full h-fit text-white mt-10'>
                        <Leaderboard filtered_users={filtered_users} set_inspect_user_fn={set_inspect_user}></Leaderboard>
                    </div>
                )
            }

        </div>
    )
}


function InspectUser(
    {
        user,
        set_sorted_game,
        sorted_game,
    }
    :
    {
        user:string,
        set_sorted_game:(v:string) => void,
        sorted_game:string,
    }
) {
    let rating_list_item = rating_list.find((v) => {return v.username == user})
    

    if (rating_list_item) {

        return (
            <div className='w-full h-fit rounded-sm'>
                <div className='w-1/2 float-right relative text-right h-8 text-2xl'>
                    <div className='w-fit h-full bg-gray-900 float-right pr-6 pl-6 rounded-tr-md rounded-tl-md'>
                        {user}
                    </div>
                </div>
                <div className='w-1/2 h-8 relative '>
                    <a className='block float-left w-fit h-full bg-gray-800 rounded-tl-md rounded-tr-md mr-1 cursor-pointer'
                        href='/FateRank'
                    >
                        <div className='pl-2 pr-2 pt-1'>
                                Go Back
                        </div>
                    </a>
                    {
                        sorted_game == "all" ?
                        (
                            <div className='float-left w-fit h-full bg-gray-700 rounded-tl-md rounded-tr-md mr-1 cursor-pointer'
                                onClick={
                                    () => {
                                        set_sorted_game("all")
                                    }
                                }
    
                            >
                                <div className='pl-2 pr-2 pt-1'>
                                        All
                                </div>
                            </div>
                        )
                        :
                        (
                            <div className='float-left w-fit h-full bg-gray-800 rounded-tl-md rounded-tr-md mr-1 cursor-pointer'
                                onClick={
                                    () => {
                                        set_sorted_game("all")
                                    }
                                }
    
                            >
                                <div className='pl-2 pr-2 pt-1'>
                                        All
                                </div>
                            </div>
                        )
                    }
                    {
                        sorted_game == "start" ?
                        (
                            <div className='float-left w-8 h-full bg-gray-700 rounded-tl-md rounded-tr-md mr-1 cursor-pointer'
                                onClick={
                                    () => {
                                        set_sorted_game("start")
                                    }
                                }
                            >
                                <StartggLogo></StartggLogo>
                            </div>
                        )
                        :
                        (
                            <div className='float-left w-8 h-full bg-gray-800 rounded-tl-md rounded-tr-md mr-1 cursor-pointer'
                                onClick={
                                    () => {
                                        set_sorted_game("start")
                                    }
                                }
                            >
                                <StartggLogo></StartggLogo>
                            </div>
                        )
                    }
                    {
                        sorted_game == "challonge" ?
                        (
                            <div className=' float-left w-8 h-full bg-gray-700 rounded-tl-md rounded-tr-md p-1 mr-1 cursor-pointer'
                            onClick={
                                    () => {
                                        set_sorted_game("challonge")
                                    }
                                }
                            >
                                <ChallongeLogo></ChallongeLogo>
                            </div>
                        )
                        :
                        (
                            <div className=' float-left w-8 h-full bg-gray-800 rounded-tl-md rounded-tr-md p-1 mr-1 cursor-pointer'
                            onClick={
                                    () => {
                                        set_sorted_game("challonge")
                                    }
                                }
                            >
                                <ChallongeLogo></ChallongeLogo>
                            </div>
                        )
                    }
                </div>
                <div className='absolute w-full h-8 -z-10 bg-gray-900'>
                    No Games to Report
                </div>
                <div className='w-full h-fit z-20'>
                    <InspectUserGameLog user_elo_history={rating_list_item?.player_elo_history} platform_filter={sorted_game} />
                </div>
    
            </div>
        )
    }
    else {
        return <div>wtf</div>
    }
}

function InspectUserGameLog(
    {
        user_elo_history,
        platform_filter
    }
    :
    {
        user_elo_history:UserEloHistory[],
        platform_filter:string
    }
) {

    let list:any[] = [];

    user_elo_history.forEach((v) => {
        list.push(
            <InspectUserGameLogItem individual_user_elo_history={v} platform_filter={platform_filter}></InspectUserGameLogItem>
        )
    })

    return (
        <div className='w-full h-fit'>
            {list}
        </div>
    )
}


function InspectUserGameLogItem(
    {
        individual_user_elo_history,
        platform_filter
    }
    :
    {
        individual_user_elo_history:UserEloHistory,
        platform_filter:string,
    }
) {
    console.log(platform_filter)
    console.log(individual_user_elo_history)

    if (individual_user_elo_history.elo_change > 0 && (platform_filter == "all" || platform_filter == individual_user_elo_history.platform)) {
        return (
            <div className='w-full h-8 bg-gray-900 overflow-x-clip'>
                {/* Platform */}
                <div className='w-8 h-8 float-left relative '>
                    {
                        individual_user_elo_history.platform == "start" ?
                        (
                            <StartggLogo></StartggLogo>
                        )
                        :
                        (
                            <></>
                        )
                    }
                    {
                        individual_user_elo_history.platform == "challonge" ?
                        (
                            <div className='p-1'>
                                <ChallongeLogo></ChallongeLogo>
                            </div>
                        )
                        :
                        (
                            <></>
                        )
                    }
                </div>
                {/* Username */}
                <div className='inspect_game_column text-center h-full border-r float-left relative'>
                    <div className='w-full h-fit top-1/2 -translate-y-1/2 relative text-ellipsis truncate overflow-hidden lg:text-base text-sm'>
                        {individual_user_elo_history.player_username} vs {individual_user_elo_history.other_player_username}
                    </div>
                </div>
                {/* Elo Change */}
                <div className='inspect_game_column  h-full bg-green-950 float-left pl-3 pr-3 relative'>
                    <div className='w-full h-fit top-1/2 text-center -translate-y-1/2 relative'>
                        +{individual_user_elo_history.elo_change.toFixed(2)}
                    </div>
                </div>
            </div>
        )
    }
    else if (individual_user_elo_history.elo_change < 0 && (platform_filter == "all" || platform_filter == individual_user_elo_history.platform)) {
        return (
            <div className='w-full h-8 bg-gray-900 overflow-x-clip'>
                {/* Platform */}
                <div className='w-8 h-8 float-left relative '>
                    {
                        individual_user_elo_history.platform == "start" ?
                        (
                            <StartggLogo></StartggLogo>
                        )
                        :
                        (
                            <></>
                        )
                    }
                    {
                        individual_user_elo_history.platform == "challonge" ?
                        (   
                            <div className='p-1'>
                                <ChallongeLogo></ChallongeLogo>
                            </div>
                        )
                        :
                        (
                            <></>
                        )
                    }
                </div>
                {/* Username */}
                <div className='inspect_game_column text-center h-full text-ellipsis border-r float-left relative'>
                    <div className='w-full h-fit top-1/2 -translate-y-1/2 relative text-ellipsis truncate overflow-hidden lg:text-base text-sm'>
                        {individual_user_elo_history.player_username} vs {individual_user_elo_history.other_player_username}
                    </div>
                </div>
                {/* Elo Change */}
                <div className='inspect_game_column  h-full bg-red-950 float-left pl-3 pr-3 relative'>
                    <div className='w-full h-fit top-1/2 text-center -translate-y-1/2 relative'>
                        {individual_user_elo_history.elo_change.toFixed(2)}
                    </div>
                </div>
            </div>
        )
    }
    else {
        return <></>
    }

    

}

function StartggLogo() {
    return (
        <svg
        className='w-full h-full'
        viewBox="0 0 600 450"
        width={48}
        height={48}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M149.2 225.4h60.2c5.5 0 10-4.5 10-10v-60.2c0-5.5 4.5-10 10-10h220.8c5.5 0 10-4.5 10-10V74.8c0-5.5-4.5-10-10-10H219.4c-44.3 0-80.3 35.9-80.3 80.3v70.2c0 5.5 4.5 10 10.1 10z"
                fill="#4C74B9"
            />
            <path
                d="M450.2 225.4H390c-5.5 0-10 4.5-10 10v60.2c0 5.5-4.5 10-10 10H149.2c-5.5 0-10 4.5-10 10v60.2c0 5.5 4.5 10 10 10H380c44.3 0 80.3-35.9 80.3-80.3v-70.2c0-5.5-4.5-10-10.1-10z"
                fill="#E8326A"
            />
        </svg>
    );
}

function ChallongeLogo() {
  return (
    <svg
      viewBox="0 0 77.53594 84.504372"
      className='w-full h-full'
      width={48}
      height={48}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g transform="translate(-15.823149,-87.866034)">
        <g transform="matrix(0.26458333,0,0,0.26458333,15.823147,87.866034)">
          <g transform="matrix(3.8911325,0,0,3.8911325,-843.68405,0)">
            <path
              d="m 291.496,17.625 c -21.852,5.605 -41.235,15.521 -56.801,32.248 3.926,4.251 8.416,5.555 13.744,6.55 11.443,-11.805 25.47,-19.303 41.265,-23.855 3.881,-1.12 1.923,-11.453 1.792,-14.943 z"
              fill="#ff7324"
              fillRule="evenodd"
            />
            <path
              d="m 233.925,18.311 c -16.354,9.442 -21.958,30.361 -12.517,46.714 4.875,8.443 12.81,14.021 21.594,16.141 26.505,6.385 48.655,-21.885 47.718,-46.69 -15.059,4.472 -28.147,11.792 -38.855,22.549 31.46,5.422 3.104,27.607 -17.051,13.984 -14.457,-9.772 -16.144,-28.107 -7.929,-41.825 5.047,-8.429 12.112,-11.646 20.633,-15.281 -4.652,0.476 -9.282,1.918 -13.593,4.408 z"
              fill="#ff7324"
              fillRule="evenodd"
            />
            <path
              d="m 291.387,0 c -29.036,8.964 -60.413,17.076 -62.222,35.94 -0.402,2.803 0.189,5.862 2.14,9.24 0.625,1.081 1.263,2.048 1.917,2.919 14.912,-16.892 33.967,-26.92 56.605,-32.691 3.915,-0.998 1.692,-11.919 1.56,-15.408 z"
              fill="#ff7324"
              fillRule="evenodd"
            />
          </g>
        </g>
      </g>
    </svg>
  );
}

function Leaderboard(
    {
        filtered_users,
        set_inspect_user_fn
    }
    :
    {
        filtered_users:string[],
        set_inspect_user_fn: (s:string) => void
    }
) {
    
    let x:any[] = [];

    for (let index = 0; index < rating_list.length; index++) {
        const element = rating_list[index];
        
        x.push(
            <LeaderboardItem
            item={element}
            filter_list={filtered_users}
            rank={index + 1}
            set_inspect_user={set_inspect_user_fn}
            ></LeaderboardItem>
        )
    }

    return (
        <div className='lg:w-3/4 w-full h-fit bg-gray-800 left-1/2 -translate-x-1/2 relative'>
            <LeaderboardHeader></LeaderboardHeader>  
            {x}      
        </div>
    )
}

function LeaderboardHeader() {


    return (
        <div className='w-full h-fit'>
            <div className='h-fit float-left bg-gray-900 w-1/5 text-center'><div className='inline-block'>Ranking</div> <div className='text-xs lg:inline-block hidden'>Confidence</div></div>
            <div className='h-fit float-left bg-gray-700 pl-2 pr-2 lg:w-1/5 w-2/5 text-center'>Username</div>
            <div className='h-fit float-left bg-gray-900 pl-2 pr-2 w-1/5 text-center'>ELO</div>
            <div className='h-fit float-left bg-gray-700 w-1/5 hidden lg:block text-center'>Region</div>
            <div className='h-fit float-left bg-gray-700 lg:bg-gray-900 pl-2 pr-2 lg:w-1/5 w-1/5 text-center'>Slug</div>
        </div>
    )
}


function LeaderboardItem(
    {
        item,
        filter_list,
        rank,
        set_inspect_user
    }
    :
    {
        item:UserRatingItem,
        filter_list:string[],
        rank:number,
        set_inspect_user:(s:string) => void
    }
) {
    if (filter_list.length == 0) {
        return (
            <div className='w-full h-fit block'
            >
                {/* Rank and confidence */}
                <div className='border-t h-fit float-left bg-gray-900 w-1/5 text-center'>
                    <div className='inline-block'>{rank}</div>
                    <ConfidenceText conf={item.confidence}></ConfidenceText>
                </div>
                {/* Username */}
                <div className='cursor-pointer underline border-t h-fit float-left bg-gray-700 pl-2 pr-2 w-2/5 lg:w-1/5 text-center overflow-hidden text-ellipsis truncate'
                onClick={() => {
                    window.history.replaceState(null,"","?inspect=" + item.username);
                    set_inspect_user(item.username)
                }}
                >{item.username}</div>
                {/* Elo */}
                <div className='cursor-pointer border-t underline h-fit float-left bg-gray-900 pl-2 pr-2 w-1/5 text-center'
                    onClick={() => {
                        window.history.replaceState(null,"","?inspect=" + item.username);
                        set_inspect_user(item.username)
                    }}
                >{item.elo.toFixed(2)}</div>
                {/* Region */}
                <div className='border-t h-fit float-left bg-gray-700 w-1/5 hidden lg:block text-center'>{item.region}</div>
                {/* Slug */}
                <div>
                    <a className='border-t h-fit underline float-left bg-gray-700 lg:bg-gray-900 pl-2 pr-2 lg:w-1/5 w-1/5 text-center block overflow-hidden text-ellipsis lg:hidden md:hidden' href={'https://start.gg/' + item.slug}>startgg</a>
                    <a className='border-t h-fit underline float-left bg-gray-700 lg:bg-gray-900 pl-2 pr-2 lg:w-1/5 w-1/5 text-center hidden overflow-hidden text-ellipsis lg:block md:block' href={'https://start.gg/' + item.slug}>{item.slug}</a>
                </div>
                 
            </div>
        )
    }
    else {
        if (filter_list.includes(item.slug) || filter_list.includes(item.username.toLowerCase())) {
            return (
            <div className='w-full h-fit block'
            >
                <div className='border-t h-fit float-left bg-gray-900 w-1/5 text-center'>
                    <div className='inline-block'>{rank}</div>
                    <ConfidenceText conf={item.confidence}></ConfidenceText>
                </div>
                <div className='cursor-pointer border-t h-fit float-left bg-gray-700 pl-2 pr-2 w-1/5 text-center overflow-hidden text-ellipsis truncate'
                onClick={() => {
                    window.history.replaceState(null,"","?inspect=" + item.username);
                    set_inspect_user(item.username)
                }}
                >{item.username}</div>
                <div className='cursor-pointer border-t h-fit float-left bg-gray-900 pl-2 pr-2 w-1/5 text-center'
                    onClick={() => {
                        window.history.replaceState(null,"","?inspect=" + item.username);
                        set_inspect_user(item.username)
                    }}
                >{item.elo.toFixed(2)}</div>
                <div className='border-t h-fit float-left bg-gray-700 w-1/5 hidden lg:block text-center'>{item.region}</div>
                <a className='border-t h-fit float-left bg-gray-700 lg:bg-gray-900 pl-2 pr-2 lg:w-1/5 w-2/5 text-center block' href={'https://start.gg/' + item.slug}>{item.slug}</a>
            </div>
        )
        }
        else {
            return (
                <>

                </>
            )
        }
    }

}

function ConfidenceText({conf}:{conf:number}) {
    if (conf >= 50) {
        return <div className='text-xs inline-block text-white ml-1 w-6'>{conf}%</div>
    }
    else if (conf >= 25) {
        return <div className='text-xs inline-block text-yellow-300 ml-1 w-6'>{conf}%</div>
    }
    else {
        return <div className='text-xs inline-block text-red-500 ml-1 w-6'>{conf}%</div>
    }
}


function PlayerStatsWindow(
    {
        username,
    }
    :
    {
        username:string,
    }
) {
    let rating_list_item = rating_list.find((x) => {return x.username == username})

    let rivals_html:any[] = [];

    rating_list_item?.player_info.rivals.forEach(element => {
        rivals_html.push(
            <div>
                <h2 className='relative text-5xl font-bold text-center'>{element.rival_name}</h2>
                <h3 className='relative text-2xl font-bold text-center mt-2'>Wins {element.rival_wins} Losses {element.rival_losses}</h3>
                <div className='w-7/8 relative left-1/2 -translate-x-1/2' >
                    <PlayerSetContainer sets={element.recent_sets}/>
                </div>
            </div>
        )
    });


    if (rating_list_item) {
        return (
            <div className='absolute w-[1920px] h-270 bg-black text-white overflow-x-hidden overflow-y-hidden' id='background'>
                {/* Sponsored eckes dee */}
                <div className='absolute w-full h-fit text-xl text-nowrap marquee -translate-x-1/1 z-10' id='advertisement'>
                    THIS TOURNAMENT WAS BROUGHT TO YOU WITH SUPPORT FROM FATERANK. USE FATERANK TODAY AT biggpiu.github.io/FateRank
                </div>
                {/* User name */}
                <div className='bg-black z-20'>
                    <h1 className='relative text-7xl font-black text-center  mt-5'>{username}</h1>
                    <h2 className='relative text-3xl text-center font-bold mt-2'>FateRank Position: {rating_list_item.position}</h2>
                    <h2 className='relative text-3xl text-center font-bold mt-2'>ELO: {rating_list_item.elo.toFixed(3)}</h2>
                    <h2 className='relative text-3xl text-center font-bold mt-2'>Region: {rating_list_item.region}</h2>
                </div>
                {/* Left Block (rivalaries) */}
                <div className='p-4 w-1/2 h-4/5 float-left'>
                    <div className='w-full h-full border rounded-md'>
                        <h1 className='relative text-7xl font-bold text-center'>Rivals</h1>
                        {rivals_html}
                    </div>
                </div>
                {/* Right block (Best wins) */}
                <div className='p-4 w-1/2 h-4/5 float-left'>
                    <div className=' w-full h-full border rounded-md'>
                        <h1 className='relative text-7xl font-bold text-center'>Best Wins</h1>
                        <div className='w-9/10 relative left-1/2 -translate-x-1/2'>
                            <PlayerSetContainer sets={rating_list_item.player_info.best_wins}></PlayerSetContainer>
                        </div>
                    </div>
                </div>
            </div>
        )
    }
    else {
        return (
            <div className='absolute w-[1920px] h-270 bg-black text-white'>
                <h1 className='absolute top-1/2 -translate-1/2 left-1/2 text-9xl text-center'>USER NOT FOUND</h1>
            </div>
        )
    }
}

function PlayerSetContainer(
    {
        sets
    }
    :
    {
        sets:TournamentSet[]
    }
) {
    let list:any[] = [];

    sets.forEach(element => {
        if (element.winner_score > element.loser_score) {
            list.push(
                <div className='w-full h-10 relative text-xl bg-gray-900 rounded-md mb-2 mt-2'>
                    {/* Score Left */}
                    <div className='float-left w-1/10 h-full bg-green-600 rounded-l-md border-r-2'>
                        <div className='relative text-center top-1/2 -translate-y-1/2'>
                            {element.winner_score}
                        </div>
                    </div>
                    {/* Username left*/}
                    <div className='float-left w-4/10 h-full border-r'>
                        <div className='relative text-center top-1/2 -translate-y-1/2'>
                            {element.winner_name}
                        </div>
                    </div>
                    {/* Username right */}
                    <div className='float-left w-4/10 h-full border-l'>
                        <div className='relative text-center top-1/2 -translate-y-1/2'>
                            {element.loser_name}
                        </div>
                    </div>
                    {/* Score Right */}
                    <div className='float-left w-1/10 h-full bg-red-600 rounded-r-md border-l-2'>
                        <div className='relative text-center top-1/2 -translate-y-1/2'>
                            {element.loser_score}
                        </div>
                    </div>
                </div>
            )
        }
        else {
            list.push(
                <div className='w-full h-10 relative text-xl bg-gray-900 rounded-md mb-2 mt-2'>
                    {/* Score Left */}
                    <div className='float-left w-1/10 h-full bg-red-600 rounded-l-md border-r-2'>
                        <div className='relative text-center top-1/2 -translate-y-1/2'>
                            {element.winner_score}
                        </div>
                    </div>
                    {/* Username left*/}
                    <div className='float-left w-4/10 h-full border-r'>
                        <div className='relative text-center top-1/2 -translate-y-1/2'>
                            {element.winner_name}
                        </div>
                    </div>
                    {/* Username right */}
                    <div className='float-left w-4/10 h-full border-l'>
                        <div className='relative text-center top-1/2 -translate-y-1/2'>
                            {element.loser_name}
                        </div>
                    </div>
                    {/* Score Right */}
                    <div className='float-left w-1/10 h-full bg-green-600 rounded-r-md border-l-2'>
                        <div className='relative text-center top-1/2 -translate-y-1/2'>
                            {element.loser_score}
                        </div>
                    </div>
                </div>
            )
        }

    });

    return (
        <div>
            {list}
        </div>
    )
}


export default App