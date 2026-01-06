import { ListNode } from "./list-node.js";
export class LinkedList {
    head = null;
    length = 0;
    append(value) {
        const newNode = new ListNode(value);
        if (!this.head) {
            this.head = newNode;
        }
        else {
            let current = this.head;
            while (current.next) {
                current = current.next;
            }
            current.next = newNode;
        }
        this.length++;
    }
    prepend(value) {
        const newNode = new ListNode(value);
        if (!this.head) {
            this.head;
        }
        else {
            newNode.next = this.head;
            this.head = newNode;
        }
        this.length++;
    }
}
//# sourceMappingURL=linked-list.js.map