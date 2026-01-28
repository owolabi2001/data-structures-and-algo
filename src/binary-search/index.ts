export const search = (array: number[], target: number): number => {
    const middleIndex = Math.floor(array.length / 2);
    const middleElement = array[middleIndex];

    if (array.length === 0) {
        return -1;
    }

    if (middleElement === target) {
        return middleIndex;
    } else if (target < middleElement) {
        return search(array.slice(0, middleIndex), target);
    } else {
        const result = search(array.slice(middleIndex + 1), target);
        return result === -1 ? -1 : result + middleIndex + 1;
    }
}