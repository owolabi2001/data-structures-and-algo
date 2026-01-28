export const addTwoNumbers = (l1, l2) => {
    const linkedListArray1 = convertLinkedListToArray(l1);
    const linkedListArray2 = convertLinkedListToArray(l2);
    const loopLength = Math.max(linkedListArray1.length, linkedListArray2.length);
    let carry = 0;
    for (let i = 0; i < loopLength; i++) {
        const sum = (linkedListArray1[i] || 0) + (linkedListArray2[i] || 0) + carry;
        carry = Math.floor(sum / 10);
        const digit = sum % 10;
    }
};
export const convertLinkedListToArray = (head) => {
    const result = [];
    let current = head;
    if (head === null)
        return result;
    while (current) {
        result.push(current.value);
        current = current.next;
    }
    return result;
};
//# sourceMappingURL=add-two-numbers.js.map