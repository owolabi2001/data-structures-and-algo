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
    find(value) {
        let current = this.head;
        while (current) {
            if (current.value === value) {
                return current;
            }
            current = current.next;
        }
        return null;
    }
    remove(value) {
        if (!this.head)
            return false;
        let current = this.head;
        let previous = null;
        while (current) {
            if (current.value === value) {
                if (previous) {
                    previous.next = current.next;
                }
                else {
                    this.head = current.next;
                }
                this.length--;
                return;
            }
            previous = current;
        }
    }
    toArray() {
        const elements = [];
        let current = this.head;
        while (current) {
            elements.push(current.value);
            current = current.next;
        }
        return elements;
    }
}
//# sourceMappingURL=linked-list.js.map