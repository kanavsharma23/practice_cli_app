import dotenv from 'dotenv';
dotenv.config();

const token = process.env.TMDB_TOKEN;

if(!token){
  console.log("Token is missing");
  process.exit(1);
}
// it will ignore node and server.js from my command line
const args = process.argv.slice(2);

function getArgValue(flag){
  // find --search and then search value after it
  const index = args.indexOf(flag);
  return (index === -1) ? null : args[index + 1];
}
const searchQuery = getArgValue('--search');
const year = getArgValue('--year');

if(!searchQuery){
  console.log("Search query is missing");
  process.exit(1);
}

// building api url
import axios from 'axios';

const params = {
  apikey: token,
  s: searchQuery,
};

if(year){
  params.y = year;
}

try{
  const response = await axios.get("https://www.omdbapi.com/", {
    params,
  });

  const data = response.data;
  if(!data){
    console.log("No data found");
    process.exit(1);
  }


  console.log(`\n Search result for ${searchQuery}`);
  

  data.Search.forEach((movie,index) => {
    console.log(
      `${index+1}. ${movie.Title} ${movie.Year} ${movie.Type}`
    )
  });
}catch(e){
  console.log("Error occurred while fetching data", e.message);
}



git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/kanavsharma23/practice_cli_app.git
git push -u origin main