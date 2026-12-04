---
title: "队列的两种实现方式"
published: 2021-04-15
description: "队列的两种实现方式"
tags: ["数据结构"]
category: "数据结构"
draft: false
---

#### [¶](#队列的链式实现-🐨)队列的链式实现 🐨

- 🌻 链队的初始化实现采用的是不带头结点的方法，前边链式实现顺序表和栈时用的带头结点的方法，这次用不带头结点的方法，一是多掌握，二是考试考到可以做快。☁️
  - 初始化队列时由于不带头指针，在第一个位置加了一个 if()判断，区别于后边结点的插法。🐑
  - 由于头指针和尾指针都是指向相同类型的结构体，把两个指针定义到同一个结构体中，否则，还要在 main()函数中定义头指针和尾指针，然后传入函数中操作，形参也要多定义一个。
  - 由于没定义头结点，只能定义指针，在形参中一定注意使用引用

- ➕ 自我反省 - ⚠️ 自己做的时候在定义出队函数时没注意，然后运行时发现连续出队两次就报错,调试半天才发现在形参中未定义引用类型。再复习一次关于结点与指针是否使用引用 ⚠️ - 因为不定义引用类型，如果传进去的是个结点，系统在内存中开辟一片区域，里面存有和传入节点一样的 data，一样的 next，因为形参结点带有传入结点的 next 指针域，对复制的结点操作一样能改变原结点后边的结点。如果是指针的话，传入的是指针指向的地址，指针操作了结点后，不改变原来 main()函数的指针指向的地址，如果没对结点进行增删，再次调用函数，不会对原队列有影响，否则，传入的指针的会找不到指向的位置。定义了引用类型，上边的错误就不会存在。 - 详情参考 ` bool DeQueue() ,EleType GetTop(),void Print(),string IsEmpty()`这四个函数形参的定义。

查看具体代码
#include<iostream>
using namespace std;
typedef int EleType;
typedef struct Node {
	EleType data;
	struct Node* next;
}*LinkNode;
//将头指针尾指针放入一个结构体中
typedef struct LNode {
	LinkNode front, rear;
}LinkQueue;
//入队
bool EnQueue( LinkQueue& r, EleType x) {
	LinkNode q = r.rear, s;
	s = new Node;
	s->data = x;
	s->next = nullptr;
	q->next = s;
	q = q->next;
	return true;
}
//出队
bool DeQueue(LinkQueue &r, EleType& x) {
	LinkNode q;
	if (r.front == nullptr) {
		x = 999999999;//如果x打印为999999999表示链队列为空。
		return false;
	}
	x = r.front->data;
	q = r.front;
	r.front = r.front->next;
	delete q;
	return true;
}
//初始化队列
LinkNode InitQueue(LinkNode& L, LinkQueue& r, EleType a[], int n) {
	/*L = new Node;*/
	L = nullptr;
	LinkNode s;
	r.front = L;
	r.rear = L;
	for (int i = 0; i < n; i++)
	{
		s = new Node;
		s->data = a[i];
		s->next = nullptr;

		if (i == 0)
		{
			r.rear = s;
			s->next = nullptr;
			r.front = r.rear;
			L = r.rear;
		}
		else {
			r.rear->next = s;
			r.rear = s;
		}
	}
	return L;
}
//取队头元素
EleType GetTop(LinkQueue r) {
	EleType x;
	if (r.front == nullptr) //记得加条件判断当前栈是否为空，否则当队列为空时，出队会出错。
		return 0;
	else
		x = r.front->data;
	return x;
}
//判空
string IsEmpty( LinkQueue r) {
	string text;
	if (r.front == nullptr)
		text = "队列为空";
	else
		text = "队列不为空";
	return text;
}
void Print( LinkQueue r) {
	LinkNode s=r.front;
	while (s!=nullptr)
	{
		cout << s->data << " ";
		s = s->next;
	}
	cout << endl;
}
int main() {
	LinkNode L;
	LinkQueue r;
	EleType x;
	/*EleType a[] = { 1,2,3,999,888,555 };*/
	EleType a[] = { 1 };
	InitQueue(L, r, a, 1);
	Print(r);
	cout << IsEmpty( r) << endl;
	GetTop(r);
	EnQueue( r, 55);
	Print(r);
	DeQueue( r, x);
	cout << x << endl;
	DeQueue(r, x);
	cout << x << endl;
	DeQueue(r, x);
	cout << x << endl;
	return 0;
}

#### [¶](#顺序队列的实现-⛅️)顺序队列的实现 ⛅️

- 由于顺序队列采用一般的数组的话，当出队入队多进行几次，就会出现上溢。🐐
- 采用循环数组可以提高空间利用率。🤡
- 核心是操作数组下标时，要采用取余的方式。👑
- 头指针指向第一个元素的位置，尾指针指向最后一个元素的位置，有三种判断队列是否为空，满的方式。🎲
  - 牺牲一个存储单元来判断队列是否为满，队满 L.rear + 1) % MaxSize == L.front % MaxSize；队空 L.front % MaxSize == L.rear % MaxSize；
  - 增加一个变量存储当前的队列长度，就不用牺牲存储单元，length=0，空；length=MaxSize 满。
  - 增加一个 flag 变量，如果出队就改变 flag = -1，入队 flag = 0。在判断 front == rear 时，flag = -1 队空，flag = 0 队满。
- 头指针尾指针的位置并不是固定放在某个位置，看具体的题，具体判断。💮

- 自我反省关于多次调用 Print()函数出现错误 😢 - ⚠️ 由于在 Print() 定义了引用变量，导致多次打印数组错误，对链式的数据结构，采用定义引用形参打印时没影响，静态数据结构用引用就会影响！⚠️

查看具体代码
#include<iostream>
#define MaxSize 10
using namespace std;
typedef int EleType;
typedef struct Queue {
	EleType data[MaxSize];
	int front;
	int rear;
	int length;
}SeqQueue;
void InitQueue(SeqQueue& L) {
	//顺序循环队列初始化将头指针和尾指针同时指向数组高端
	//头指针指向第一个元素前的位置，尾指针指向最后一个元素的位置
	L.front = 0; // front 指向队头元素
	L.rear = 0;  // rear 指向队尾元素
	L.length = 0;
	int x;
	cin >> x;
	while (x != 999)
	{
		if (L.length <= MaxSize)
		{

			L.data[L.rear % MaxSize] = x;
			L.rear = (L.rear + 1) % MaxSize;
			cin >> x;
		}
		L.length++;
	}

}
bool QueueEmpty(SeqQueue& L) {
	if (L.rear == L.front - 1)
		return true;
	else
		return false;
}
void DestoryQueue(SeqQueue& L) {
	L.front = L.rear = MaxSize - 1;
}
//入队
bool EnQueue(SeqQueue& L, int  x) {
	if ((L.rear + 1) % MaxSize == L.front % MaxSize)//牺牲一个存储单元来判断队列是否为满，队满，L.rear+1 = L.front；
		return false;
	//if (L.length == MaxSize)//增加一个变量存储当前的队列长度，就不用牺牲存储单元
	//	return false;
	//if (L.front % MaxSize == L.rear%MaxSize && L.falg == -1)//增加一个变量存储最后一次的操作是出队还是入队，就不用牺牲存储单元
	//	return false;
	else
		L.data[L.rear] = x;
	L.rear = (L.rear + 1) % MaxSize;
	L.length++;
	return true;
}
//出队
bool DeQueue(SeqQueue& L, int& x) {
	if (L.front % MaxSize == L.rear % MaxSize)//牺牲一个存储单元来判断队列是否为满，队空，和初始化一样，L.frontt = L.rear;
		return false;
	//if (L.length == 0)//增加一个变量存储当前的队列长度，就不用牺牲存储单元
	//	return false;
	//if (L.front % MaxSize == L.rear%MaxSize && L.falg == -1)//增加一个变量存储最后一次的操作是出队还是入队，就不用牺牲存储单元
	//	return false;
	else
	{
		x = L.data[L.front];
		L.front = (L.front + 1) % MaxSize;
	}
	L.length--;
	return true;
}
EleType GetHead(SeqQueue& L, EleType& x) {
	x = L.data[L.front];
	return x;
}
void Print(SeqQueue L) {
	EleType num;
	for (int i = 0; i < L.length; i++)
	{
		num = (L.front) % MaxSize;
		cout << L.data[num] << " ";
		L.front = (L.front + 1) % MaxSize;
	}
	cout << endl;
}
int main() {
	SeqQueue L = {};
	int x, y;
	InitQueue(L);
	Print(L);
	EnQueue(L, 5);
	Print(L);
	DeQueue(L, x);
	cout << "出队元素：" << x << endl;
}
