import { ListNode } from "./list-node.js";

export class LinkedList<T> {
    head: ListNode<T> | null = null;
    length: number = 0

    append(value:T){
        const newNode = new ListNode<T>(value);

        if(!this.head){
            this.head = newNode;
        }else{
            let current = this.head;
            while(current.next){
                current = current.next;
            }
            current.next = newNode;
        }
        this.length++;
    }

    prepend(value:T){
        const newNode = new ListNode<T>(value);

        if(!this.head){
            this.head
        }else{
            newNode.next = this.head;
            this.head = newNode;
        }

        this.length++;
    }

    find(value:T): ListNode<T> | null {
        let current = this.head;

        while(current){
            if(current.value === value){
                return current;
            }
            current = current.next;
        }

        return null;
    }

    remove(value:T) {
        if (!this.head) return false;

        let current = this.head;
        let previous: ListNode<T> | null = null;

        while(current){
            if(current.value === value){
                if(previous){
                    previous.next = current.next;
                }else{
                    this.head = current.next;
                }

                this.length--;
                return;
            }
            previous = current;
        }
    }

    toArray(): T [ ]{
        const elements: T[] = [];
        let current = this.head;

        while(current){
            elements.push(current.value);
            current = current.next;
        }

        return elements;
    }

}