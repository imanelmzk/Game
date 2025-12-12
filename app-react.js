const game = [
    {category : "Action", title:"Assasin card", img:"img/Trending_1.jpg"},
    {category : "Adventure", title: "Fortnite game", img: "img/Trending_2.jpg"},
    {category : "Racing", title: "Car racing", img: "img/Trending_3.jpg"},
    {category : "Sports", title: "Football game", img: "img/Trending_4.jpg"},
    {category : "Puzzle", title: "Brain teaser", img: "img/Trending_5.jpg"},
];

function GameCard(props){
    return(
        <div className = "card">
            <img src={propos.img} alt={props.title} />
            <div className="cardInfo">
                <div className="cardName">
                    <p>{props.category}</p>
                    <h3>{props.title}</h3>
                </div>
                <a href="#" className="icon">
                    <img src="img/icon/download-solid-full.svg"></img>
                </a>
            </div>
        </div>
    );
}

function TrendingGames(){
    return(
        <div className="trendingContainer">
            <span>TRENDING</span>
            <div className="trendingHeader">
                <h1>Trending Games</h1>
                <button className="btn">View All</button> 
            </div>

            <div className="trendingCrad">
                {game.map(game => (
                    <GameCard 
                        key={game.title}
                        category={game.category}
                        title={game.title}
                        img={game.img}
                    />
                ))}
            </div>
        </div>
    );
}
ReactDom.createRoot(document.getElementById("TrendingGamesRoot")).render(<TrendingGames />);