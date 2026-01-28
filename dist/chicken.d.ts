import { ListNode } from "./linked-list/list-node.js";
export declare class LinkedList<T> {
    head: ListNode<T> | null;
    length: number;
    append(value: T): void;
    prepend(value: T): void;
    find(value: T): ListNode<T> | null;
    remove(value: T): boolean;
    toArray(): T[];
}
//# sourceMappingURL=chicken.d.ts.map