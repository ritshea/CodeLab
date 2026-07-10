package main

import "fmt"

type Describer interface {
    Describe() string
}

type Item struct {
    Name string
}

func (i Item) Describe() string {
    return "Item: " + i.Name
}