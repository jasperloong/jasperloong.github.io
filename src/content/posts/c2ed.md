---
title: "队列的两种实现方式"
published: 2021-04-15
description: "链队列（不带头结点）与循环顺序队列的判空、判满、入队、出队及 C++ 实现"
tags: ["数据结构"]
category: "数据结构"
draft: false
image: "https://img11.360buyimg.com/ddimg/jfs/t1/164381/37/13849/88442/6056d5beEab4baa41/24581ffb1fa9da79.jpg"
---

## 一、链队列（不带头结点）

- 将队头指针 `front` 和队尾指针 `rear` 封装到同一个结构体 `LinkQueue` 中，方便函数传参；
- **不带头结点时的边界处理**：
  - 入队时如果队列为空（`rear == nullptr`），需要同时更新 `front = rear = s`；
  - 出队后如果队列变空（`front == nullptr`），要同步将 `rear = nullptr`，否则尾指针会变成悬空指针；
  - 修改队列指针指向的函数（`InitQueue`、`EnQueue`、`DeQueue`）必须传引用 `LinkQueue &r`。

```cpp
#include <iostream>
using namespace std;

typedef int EleType;

typedef struct Node {
    EleType data;
    struct Node *next;
} *LinkNode;

typedef struct {
    LinkNode front, rear;
} LinkQueue;

void InitQueue(LinkQueue &q) {
    q.front = nullptr;
    q.rear = nullptr;
}

bool IsEmpty(const LinkQueue &q) {
    return q.front == nullptr;
}

bool EnQueue(LinkQueue &q, EleType x) {
    LinkNode s = new Node;
    s->data = x;
    s->next = nullptr;
    if (q.rear == nullptr) {
        q.front = q.rear = s; // 空队列入第一个元素
    } else {
        q.rear->next = s;
        q.rear = s;
    }
    return true;
}

bool DeQueue(LinkQueue &q, EleType &x) {
    if (q.front == nullptr) {
        return false; // 队空
    }
    LinkNode p = q.front;
    x = p->data;
    q.front = p->next;
    if (q.front == nullptr) {
        q.rear = nullptr; // 最后一个元素出队后同步置空尾指针
    }
    delete p;
    return true;
}

bool GetFront(const LinkQueue &q, EleType &x) {
    if (q.front == nullptr) {
        return false;
    }
    x = q.front->data;
    return true;
}

void Print(const LinkQueue &q) {
    for (LinkNode p = q.front; p != nullptr; p = p->next) {
        cout << p->data << " ";
    }
    cout << endl;
}

int main() {
    LinkQueue q;
    InitQueue(q);

    EnQueue(q, 1);
    EnQueue(q, 55);
    Print(q);

    EleType x = 0;
    if (GetFront(q, x)) {
        cout << "队头元素：" << x << endl;
    }
    while (DeQueue(q, x)) {
        cout << "出队：" << x << endl;
    }
    cout << (IsEmpty(q) ? "队列为空" : "队列不为空") << endl;
    return 0;
}
```

## 二、循环顺序队列

普通数组队列在多次入队/出队后会出现“假溢出”，改用**循环数组**（下标对 `MaxSize` 取模）可以提高空间利用率。

常见的三种判空 / 判满方案：
1. **牺牲一个存储单元**（最常用）：队空 `front == rear`；队满 `(rear + 1) % MaxSize == front`。
2. **增加 `length` 变量**：`length == 0` 队空，`length == MaxSize` 队满。
3. **增加 `tag` 标志**：入队置 `1`，出队置 `0`，当 `front == rear` 时根据 `tag` 区分空或满。

> **注意**：`Print(SeqQueue L)` 如果使用值传递（拷贝一份 `L`），内部移动 `L.front` 不会影响原队列；若使用引用传递则绝不能修改 `L.front`。

```cpp
#include <iostream>
using namespace std;

#define MaxSize 10
typedef int EleType;

typedef struct {
    EleType data[MaxSize];
    int front;
    int rear;
} SeqQueue;

void InitQueue(SeqQueue &q) {
    q.front = 0;
    q.rear = 0;
}

bool QueueEmpty(const SeqQueue &q) {
    return q.front == q.rear;
}

bool QueueFull(const SeqQueue &q) {
    return (q.rear + 1) % MaxSize == q.front;
}

bool EnQueue(SeqQueue &q, EleType x) {
    if (QueueFull(q)) {
        return false;
    }
    q.data[q.rear] = x;
    q.rear = (q.rear + 1) % MaxSize;
    return true;
}

bool DeQueue(SeqQueue &q, EleType &x) {
    if (QueueEmpty(q)) {
        return false;
    }
    x = q.data[q.front];
    q.front = (q.front + 1) % MaxSize;
    return true;
}

bool GetHead(const SeqQueue &q, EleType &x) {
    if (QueueEmpty(q)) {
        return false;
    }
    x = q.data[q.front];
    return true;
}

void Print(const SeqQueue &q) {
    for (int i = q.front; i != q.rear; i = (i + 1) % MaxSize) {
        cout << q.data[i] << " ";
    }
    cout << endl;
}

int main() {
    SeqQueue q;
    InitQueue(q);
    EnQueue(q, 10);
    EnQueue(q, 20);
    EnQueue(q, 5);
    Print(q);

    EleType x = 0;
    if (DeQueue(q, x)) {
        cout << "出队元素：" << x << endl;
    }
    Print(q);
    return 0;
}
```
