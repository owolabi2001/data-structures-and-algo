import { LinkedList } from "./linked-list/linked-list.js";
console.log("Hello, World!");
const linkedList = new LinkedList();
linkedList.append(10);
linkedList.append(20);
linkedList.append(30);
console.log("Linked List Length:", linkedList.length);
linkedList.prepend(5);
console.log("Linked List Length after prepend:", linkedList.length);
console.log("linkedList", JSON.stringify(linkedList, null, 2));
//# sourceMappingURL=index.js.map