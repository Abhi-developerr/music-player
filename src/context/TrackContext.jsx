import { createContext, useContext, useRef, useState } from "react";
import useTracksDuration from "../hooks/useTrack";
import { tracks } from "../data";

const TrackContext = createContext();

const TrackProvider = ({ children }) => {
    // Refs
    const audioRef = useRef(null);
    const progressBarRef = useRef(null);

    // States
    const [trackIndex, setTrackIndex] = useState(0);
    const [track, setTrack] = useState(tracks[0]);
    const [timeProgress, setTimeProgress] = useState(0);
    const [duration, setDuration] = useState(0);
    const [isPlayListOpen, setIsPlayListOpen] = useState(false);

    // Custom hook
    const { tracksDuration, isLoadingTrackDuration } = useTracksDuration(tracks);

    // Toggle playlist visibility
    function showPlayList() {
        setIsPlayListOpen(prev => !prev);
    }

    // Go to next track
    function handleNext() {
        const nextIndex = trackIndex >= tracks.length - 1 ? 0 : trackIndex + 1;
        setTrackIndex(nextIndex);
        setTrack(tracks[nextIndex]);
    }

    // Go to previous track
    function handlePrevious() {
        const prevIndex = trackIndex === 0 ? tracks.length - 1 : trackIndex - 1;
        setTrackIndex(prevIndex);
        setTrack(tracks[prevIndex]);
    }

    // Select a track from playlist
    function handlePlayListItemClick(index) {
        setTrackIndex(index);
        setTrack(tracks[index]);
    }

    return (
        <TrackContext.Provider value={{
            audioRef,
            progressBarRef,
            trackIndex,
            track,
            tracks,
            timeProgress,
            duration,
            tracksDuration,
            isPlayListOpen,
            isLoadingTrackDuration,
            showPlayList,
            handleNext,
            handlePrevious,
            handlePlayListItemClick,
            setDuration,
            setTimeProgress
        }}>
            {children}
        </TrackContext.Provider>
    );
};

export const useTrack = () => {
    return useContext(TrackContext);
};

export default TrackProvider;
