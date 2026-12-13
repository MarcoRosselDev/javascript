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
    let newArray = []
    for (let i = 0; i < scoreArray.length; i++) {
        let thisTrackId = scoreArray[i].trackId
        let check = newArray.some(item =>item.trackId === thisTrackId)
        if (check) continue
        newArray.push(scoreArray[i])
    }
    return newArray
}

function enforceArtistQuota(dedupeArray, maxPerArtist) {
    let newArray = []
    for (let i = 0; i < dedupeArray.length; i++) {
        let {artist} = dedupeArray[i]        
        console.log(artist, maxPerArtist)

        let count = 0
        newArray.forEach(obj => {
            if(obj.artist === artist){
                count++
            }
        })
        if (count >= maxPerArtist) {
            continue
        }
        newArray.push(dedupeArray[i])
        }
    return newArray
}
let z = dedupeTracks(y);
// console.log(enforceArtistQuota(z, 1));
let w = enforceArtistQuota(z, 1)

function buildSchedule(tracks) {
    return tracks.map((track, index) => ({
        slot: index + 1,
        trackId: track.trackId
    }));
}

function remixPlaylist(input, maxPerArtist) {
    const flat    = flattenPlaylists(input);
    const scored  = scoreTracks(flat);
    const deduped = dedupeTracks(scored);
    const limited = enforceArtistQuota(deduped, maxPerArtist);
    return buildSchedule(limited);
}