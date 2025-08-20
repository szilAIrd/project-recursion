function fibsRec(n, array = [0,1]){
    
    if(n<=0){
        console.log('No elements')
        return
    }
    else {
        let g = array[array.length-1] + array[array.length-2]
        console.log(g)
        arrayLength = array.length
        array.push(g)
        console.log(array)
        if(array.length==n){
            console.log('Done',array)
            return
        }
        else {fibsRec(n,array)}
    }   
    
}

fibsRec(8)

// n = (n-1)+(n-2)

// 
// Take input from user how many fibonacci numbers: in the function call
// store it in variable n
// to calculate a fibonacci number add the two previous numbers
// then append to array
// repeat

