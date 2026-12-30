// linked list 
// singly linked list - each node reference the next node 

// doubly - each node reference both the previous and next nodes


class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}
let node1 = new Node(10);
let node2 = new Node(20);
let node3 = new Node(30);
let node4 = new Node(40);
let node5 = new Node(50);

node1.next = node2;
node2.next = node3;
node3.next = node4;
node4.next = node5;

let head = node1;

console.log(head.data);                     // 10
console.log(head.next.data);                // 20
console.log(head.next.next.data);           // 30
console.log(head.next.next.next.data);      // 40
console.log(head.next.next.next.next.data); // 50