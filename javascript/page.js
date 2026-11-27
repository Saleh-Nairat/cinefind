import axios from 'https://cdn.jsdelivr.net/npm/axios@1.7.9/+esm';
import api_key from '../key.js';

const hero_section = document.querySelector(".hero");
const params = new URLSearchParams(window.location.search);
let show = null;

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

const init = async () => {
    show = await getShowDetails();
    await showHero();
    await showCard(show);
    await showOverview();
    await showTagline();
}

init();