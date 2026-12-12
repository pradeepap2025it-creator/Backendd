let sum=require('../sum')
describe('SUM TEST SUITE',()=>{
    test('SUM OF TWO NUMBERS',()=>{
   expect(sum(2,5)).toBe(7)
})
test('SUM OF TWO NUMBERS',()=>{
   expect(sum(2,2)).toBe(4)
})
test('SUM OF TWO NUMBERS',()=>{
   expect(sum(5,5)).toBe(10)
})
})
