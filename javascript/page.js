import axios from 'https://cdn.jsdelivr.net/npm/axios@1.7.9/+esm';
import api_key from '../key.js';

const hero_section = document.querySelector(".hero");
const params = new URLSearchParams(window.location.search);
let show = null;

const map = new Map();
for(let i = 1 ; i <= 12 ; ++i){
    switch (i) {
        case 1:
            map.set('01' , 'January');
            break;
        case 2:
            map.set('02' , 'February');
            break;
        case 3:
            map.set('03' , 'March');
            break;
        case 4:
            map.set('04' , 'April');
            break;
        case 5:
            map.set('05' , 'May');
            break;
        case 6:
            map.set('06' , 'June');
            break;
        case 7:
            map.set('07' , 'July');
            break;
        case 8:
            map.set('08' , 'August');
            break;
        case 9:
            map.set('09' , 'September');
            break;
        case 10:
            map.set('10' , 'October');
            break;
        case 11:
            map.set('11' , 'November');
            break;
        case 12:
            map.set('12' , 'December');
            break;
    }
}

const getShowDetails = async () => {
    const { data } = await axios.get(`https://api.themoviedb.org/3/tv/${params.get('id')}?api_key=${api_key}`);
    return data;
}

const showHero = () => {
    document.querySelector(".hero").innerHTML = `
        <img src="https://image.tmdb.org/t/p/original${show.backdrop_path}" alt="${show.name}" class="w-full h-90 sm:h-105 bg-contain">
    `
}

const showCard = (show) => {
    let genres = '';
    for(let i = 0 ; i < show.genres.length && i < 5 ; ++i){
        genres += `. ${show.genres[i].name} `
    }
    const card = 
        `
        <div class="show flex gap-4">
            <img src="https://image.tmdb.org/t/p/w500${show.poster_path}" class="w-[12%] rounded-3xl" alt="${show.overview}">
                <div class="details w-full flex flex-col justify-start gap-3">
                    <h3 class="w-fit text-[12px] sm:text-[16px] py-1 px-1.5 text-[#F56322] bg-[#F56322]/20 font-medium rounded-2xl">SHOW DETAILS</h3>
                    <h3 class="text-white text-[18px] sm:text-[24px] font-semibold">${show.name}</h3>
                    <p class="text-[#9CA3AF]">${show.first_air_date}</p>
                    <div class="rating flex gap-1 items-center">
                        <span class="text-gray-400">10 / </span>
                        <span class="text-[#EAB308] font-semibold">${show.vote_average}</span>
                        <img src="../imgs & icons/icons/star.svg" alt="star rating icon" class="w-3">
                    </div>
                    <p class="text-[#c4c8ce] text-[12px] sm:text-[16px]">${genres}</p>
                </div>
            </div>
    `;
    document.querySelector(".card").innerHTML = card;
}

const showOverview = () => {
    const overview = document.querySelector(".overview");
    overview.innerHTML =  
    `
        <div class="bg-[#202634] rounded-lg pb-7 pl-2 pt-2 flex flex-col gap-3 justify-start">
                <h3 class="text-[#EAB308] text-[14px] sm:text-[16px] font-semibold">OVERVIEW</h3>
                <p class="font-medium text-[12px] sm:text-[18px]">${show.overview}</p>
            </div>
    `;
}

const showTagline = () => {
    const tagline = document.querySelector(".tagline");
    tagline.innerHTML = `
    <h3 class="font-medium text-[16px] sm:text-[20px] pb-3">Tagline</h3>
    <p class="text-[#9CA3AF]">${show.tagline}</p>`;
}

const showShowInformation = () => {
    const information = document.querySelector(".information");
    const date = show.first_air_date.split('-');
    information.innerHTML = `
        <h3 class="text-[16px] sm:text-[20px] font-medium pb-3">Show Information</h3>
        <div class="grid grid-cols-2 items-center">
            <div class="flex flex-col gap-1">
                <h4 class="text-[#9CA3AF] text-[14px] sm:text-[16px]">RELEASE DATE</h4>
                <h4 class="text-[12px] sm:text-[16px] font-medium pb-3">${map.get([date[1]])} ${date[2]}, ${date[0]}</h4>
                <h4 class="text-[#9CA3AF] text-[14px] sm:text-[16px]">LANGUAGE</h4>
                <h4 class="text-[12px] sm:text-[16px] font-medium pb-3">${show.spoken_languages[0].english_name}</h4>
                <h4 class="text-[#9CA3AF] text-[14px] sm:text-[16px]">COUNTRY</h4>
                <h4 class="text-[12px] sm:text-[16px] font-medium">${show.production_countries[0].name}</h4>
            </div>
            <div class="flex flex-col gap-1">
                <h4 class="text-[#9CA3AF] text-[14px] sm:text-[16px]">Number Of Seasons</h4>
                <h4 class="text-[12px] sm:text-[16px] font-medium pb-3">${show.number_of_seasons}</h4>
                <h4 class="text-[#9CA3AF] text-[14px] sm:text-[16px]">Number Of Episodes</h4>
                <h4 class="text-[12px] sm:text-[16px] font-medium pb-3">${show.number_of_episodes}</h4>
                <h4 class="text-[#9CA3AF] text-[14px] sm:text-[16px]">Vote Count</h4>
                <h4 class="text-[12px] sm:text-[16px] font-medium pb-3">${show.vote_count}</h4>
            </div>
        </div>
    `;
}

const showProduction = () => {
    const production = document.querySelector(".production");
    production.innerHTML = `
        <h3 class="text-[16px] sm:text-[20px] font-medium pb-3">Production</h3>
        <div class="flex gap-2 items-center">
            <img src="https://image.tmdb.org/t/p/w500${show.production_companies[0].logo_path}" alt="${show.production_companies[0].name} company logo" class="w-22 h-22 rounded-2xl border border-[#a1a3a8]">
            <div class="flex flex-col gap-1">
                <h4 class="font-medium text-[16px] sm:text-[18px]">${show.production_companies[0].name}</h4>
                <h4 class="text-[#9CA3AF]">${show.production_companies[0].origin_country}</h4>
            </div>
        </div>
    `;
}

const init = async () => {
    show = await getShowDetails();
    await showHero();
    await showCard(show);
    await showOverview();
    await showTagline();
    await showShowInformation();
    await showProduction();
}

init();