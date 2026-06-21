"use server"
import fs from "fs/promises"

export const submitHandle=async(e) => {
    console.log(e.get('name'), e.get('add'))
    let a = await fs.writeFile("zuhair.txt",`My Name is ${e.get('name')} and I lived at ${e.get('add')}`)
console.log(a)
  
}

