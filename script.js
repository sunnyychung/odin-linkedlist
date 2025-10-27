class LinkedList {
    constructor() {
        this.length = 0;
        this.head = null;
        this.tail = null;
    }

    append(value) {
        let newNode = new Node(value);
        this.length++;

        if (this.tail === null) {
            this.tail = newNode;
            this.head = newNode;
        }
        else {
            this.tail.nextNode = newNode;
            this.tail = newNode;
        }
    }

    prepend(value) {
        let nextNode = null;
        this.length++;
        
        if (this.head !== null) {
            nextNode = this.head;
        }

        let newNode = new Node(value, nextNode);
        this.head = newNode;
    } 

    getSize() {
        return this.length();
    }

    getHead() {
        return this.head;
    }

    getTail() {
        return this.tail;
    }

    at(index) {
        let current = this.head;
        for (let i = 1; i < index; i++) {
            if (current == null) {
                throw new Error("The index is greater than the list");
            }
            else {
                current = current.nextNode;
            }
        }
        return current.value;
    }

    pop() {
        if (this.tail) {
            let current = this.head;
            while (current.nextNode !== this.tail) {
                current = current.nextNode;
            }
            current.nextNode = null;
            this.tail = current;
            this.length--;
        }
        else if (this.tail == this.head) {
            this.tail, this.head = null;
            this.length = 0;
        }
    }

    contains(value) {
        if (this.head) {
            let current = this.head;
            while (current !== null) {
                if (current.value === value) {
                    return true;
                }
                current = current.nextNode;
            }
            return false;
        }
    }

    find(value) {
        if (this.head) {
            let counter = 1;
            let current = this.head;

            while (current !== null) {
                if (current.value === value) {
                    return counter;
                }
                current = current.nextNode;
                counter++;
            }
            return null;
        }
    }

    toString() {
        let current = this.head.nextNode;
        let string = `( ${this.head.value} ) -> `;

        while (current !== null) {
            string = string.concat(`( ${current.value} ) -> `)
            current = current.nextNode;
        }

        string = string.concat("null");

        return string;
    }

    removeAt(index) {
        if (this.head) {
            let current = this.head;

            for (let i = 0; i < index - 1; i++) {
                current = current.nextNode;
            }
            
            current.nextNode = current.nextNode.nextNode;
        }
    }
}

class Node {
    constructor(value = null, nextNode = null) {
        this.value = value;
        this.nextNode = nextNode;
    }
}

// example uses class syntax - adjust as necessary
const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

console.log(list.toString());
console.log(list.at(3));
