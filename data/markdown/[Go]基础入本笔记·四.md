slug: '5ed9ed06103af58d'
title: '[Go]基础入本笔记·四'
description: '指针'
createdAt: 1794056964402
updatedAt: null

=== meta ===

指针，对内存地址的引用

go是值传递语言，默认传值都会复制一份，在不必要场合会增大内存开销

通过 `&` 获取变量的内存地址

```go
var a int = 10
var b *int = &a
fmt.Println(b) // 0xc0000140a0
```

通过 `*` 获取指针指向的值

```go
var a int = 10
var b *int = &a
fmt.Println(*b) // 10
```

在函数中传递指针，可以修改指针指向的值

```go
func test(a *int) {
    *a = 20
}

var a int = 10
test(&a)
fmt.Println(a) // 20
```

---

node中对复杂类型是引用传递，也很难获取到内存地址
