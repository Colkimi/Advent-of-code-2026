#  Advent of Code 2026 - Day 1: Dusty Shed

Day 1 of [Advent of Code 2026](https://adventofcode.com/2026/day/1), 
Solution in **TypeScript**.

##  Problem Overview

The aim is to analyze the frequency of each ID and identify the three most and least frequently occurring IDs.
And then multiply the selected Id's to get the solution

## Part One: Three Most Common IDs

Identify the three IDs that appear most frequently in the input list and multiply them together.

## Part Two: Three Least Common IDs

Using the same input, identify the three IDs that appear least frequently and multiply them together.

## 🛠️ Implementation

### Technologies
- TypeScript
- Node.js

### Approach

1. Read the input file and convert its contents into an array of numbers.
2. Use a JavaScript `Map` to count the occurrences of each unique ID.
3. Convert the frequency map into an array of entries.
4. Sort the entries based on their frequencies.
5. Extract the first three IDs.
6. Use `reduce()` to calculate their product.

The only difference between the two parts is the sorting direction.

## Complexity
**Time complexity:
`O(n + k log k)` k being number of unique IDs

**Space complexity:
`O(n + k)`

