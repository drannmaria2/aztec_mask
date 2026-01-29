const options = {
    completionURL: "../next_block/next_block.html", // URL to proceed to after the video,
    title: "Medians and Pyramids", // If this is present, a title page is show with this text.
    title2: "Medianas y Pirámides", // If there is a title, include it in the second language here.
    bkImage: "images/mayan1.jpg", // Background image for start page
    main_dimensions: {width: 1024, height: 576},
    play1: "<img src='../game_theme/theme/icons/play.png' alt='play'>",
    play2: "<img src='../game_theme/theme/icons/play.png' alt='jugar'>",
    video_dimensions: {width: "900px", height: "auto"},
};

// For bilingual videos there are two possible formats for the following
// video object:
//    file:   "...",
//    audio1: "...",
//    audio2: "..."
// which is the format if the video is muted and there are two bilingual soundtracks.
// The other possibility is:
//    file1: "...",
//    file2: "..."
// which is used if there are two videos with different soundtracks

const video = {
    file: "videos/find_median_muted.mp4",
    audio1: "audio/find_median_eng.mp3",
    audio2: "audio/find_median_sp.mp3",
};

export {options, video};