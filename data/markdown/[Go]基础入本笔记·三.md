slug: 'a78420a529556ceb'
title: '[Go]基础入本笔记·三'
description: 'struct和interface'
createdAt: 1794048813400
updatedAt: null

=== meta ===

### struct

声明一个构造体结构

```go
// 可复用
type Rectangle struct {
    length unit8
    width unit8
}

rectangle := Rectangle{length: 10, width: 20}

// 不可复用
var rectangle2 = struct {
    length unit8
    width unit8
}{length: 10, width: 20}
```

> 简单示例，int类型不确定

### 方法

```go
func (r Rectangle) getArea() (int) {
    return r.length * r.width
}

rectangle.getArea()
```

### interface

接口定义了一组方法，任何类型只要实现了这些方法，就可以说它实现了这个接口

```go
// Rectangle构造
// ...

type Triangle struct {
    base unit8
    height unit8
}

func (t Triangle) getArea() (int) {
    return t.base * t.height / 2
}

type Graph interface {
    getArea() (int)
}

func isAreaBiggerThan(graph Graph, area int) (bool) {
    return graph.getArea() > area
}

// 使用
isAreaBiggerThan(rectangle, 100)
```

> interface定义一组方法，只要构造实现了这些方法，就可以说它实现了这个interface

