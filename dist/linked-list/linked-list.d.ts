import { ListNode } from "./list-node.js";
export declare class LinkedList<T> {
    head: ListNode<T> | null;
    length: number;
    append(value: T): void;
    prepend(value: T): void;
    find(value: T): ListNode<T> | null;
    remove(value: T): false | undefined;
    toArray(): T[];
}
//# sourceMappingURL=linked-list.d.ts.map