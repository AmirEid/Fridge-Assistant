import PagerView from 'react-native-pager-view';
import { useRef, useState } from 'react';

// Encapsulates native slider metrics, updating tracking parameters while exposing 
// standard interface delegates to toggle animations or layout dimensions safely.

export default function usePager(length: number, infinite: boolean = true) {
    const pagerRef = useRef<PagerView>(null);
    const [currentPage, setCurrentPage] = useState(1);
    //console.log(length);

    const onPageSelected = (e: { nativeEvent: { position: number } }) => {
    const position = e.nativeEvent.position;
    setCurrentPage(position);
    if (!infinite) return;
    if (position === 0) {
      setTimeout(() => {
        pagerRef.current?.setPageWithoutAnimation(length - 2);
      }, 100);
    } else if (position === length - 1) {
      setTimeout(() => {
        pagerRef.current?.setPageWithoutAnimation(1);
      }, 100);
    }
  };

    return { pagerRef, onPageSelected };
}