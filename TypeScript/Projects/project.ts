// Generic Class implementation
class StorageContainer<T> {
    private items: T[] = [];
    add(item: T): void { this.items.push(item); }
    getAll(): T[] { return this.items; }
}