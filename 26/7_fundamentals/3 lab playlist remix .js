'use strict'
import {playlists} from './3_examplePlaylis.js'

function flattenPlaylists(arrayPlaylist) {
    if (!Array.isArray(arrayPlaylist)) return []
    let plus_source = []

    for (let playlistIndex = 0; playlistIndex < arrayPlaylist.length; playlistIndex++) {
        let playlist = arrayPlaylist[playlistIndex]
        for (let track = 0; track < playlist.length; track++) {
            let obj = {
                ...playlist[track],
                source: [playlistIndex, track]
            }
            plus_source.push(obj)            
        }
    }
    return plus_source
}

let x = flattenPlaylists(playlists)

function scoreTracks(flattedPlaylist) {
    
    let newArray = []
    for (let i = 0; i < flattedPlaylist.length; i++) {  
        let {votes, bpm} = flattedPlaylist[i]      
        newArray.push({
            ...flattedPlaylist[i],
            score: votes * 10 - Math.abs(bpm - 120)
        })
    }
    return newArray
}

const y = scoreTracks(x)

function dedupeTracks(scoreArray) {
    for (let i = 0; i < scoreArray.length; i++) {
        const element = scoreArray[i];
        console.log(element);
    }
}

console.log(dedupeTracks(y));
