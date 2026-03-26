let listSinger=[
    {id:1,name:"Sơn Tùng M-TP",birthDate:"1994-07-05",nationality:"Việt Nam",followers:8500000,genre:"V-Pop"},
    {id:2,name:"Jisoo",birthDate:"1995-01-03",nationality:"Hàn Quốc",followers:32000000,genre:"K-Pop"},
    {id:3,name:"Taylor Swift",birthDate:"1989-12-13",nationality:"Mỹ",followers:95000000,genre:"Pop"}
]

const getData=()=>{
    let data=localStorage.getItem("List Singer")
    if(data){
        listSinger=JSON.parse(data)
    }
}

const saveData=()=>{
    localStorage.setItem("List Singer", JSON.stringify(listSinger))
}
saveData()

// khai báo
let tbodyElement=document.getElementById("listSinger")
let listEmpty=document.getElementById("empty")
let btnAdd=document.getElementById("btn-add")
let nameOfSinger=document.getElementById("name-of-singer")
let birthOfSinger=document.getElementById("date-of-birth")
let nationalityOfSinger=document.getElementById("nationality")
let followerOfSinger=document.getElementById("number-of-follower")
let typeOfSinger=document.getElementById("type-of-music")
let btnUpdate=document.getElementById("btn-update")
let btnCanncel=document.getElementById("btn-cancel")
let search=document.getElementById("search-input")
let btnSearch=document.getElementById("search-btn")
let cancelSearch=document.getElementById("search-cancel")
let sortElement=document.getElementById("sort-method")
let titleForm=document.getElementsByTagName("h2")[0]

getData()
const renderData=()=>{
    if(listSinger.length!=0){
        listEmpty.style.display="none"
    }else{
        listEmpty.style.display="block"
    }
    tbodyElement.innerHTML=""
    listSinger.forEach((el,index)=>{
        tbodyElement.innerHTML+=`
            <tr>
                <td>${index+1}</td>
                <td>${el.name}</td>
                <td>${el.birthDate}</td>
                <td>${el.nationality}</td>
                <td>${el.followers}</td>
                <td>${el.genre}</td>
                <td><button onclick="update(${el.id})">Sửa</button> <button onclick=deleteSinger(${el.id})>Xóa</button></td>
            </tr>
        `
    })

}
renderData()

btnAdd.addEventListener("click",(e)=>{
    e.preventDefault()
    let rawName=nameOfSinger.value.trim()
    let rawDate=birthOfSinger.value
    let rawNationality=nationalityOfSinger.value
    let rawFollower=followerOfSinger.value.trim()
    let rawType=typeOfSinger.value

    let newSinger={
        id: Date.now(),
        name:rawName,
        nationality:rawNationality,
        birthDate:rawDate,
        followers: rawFollower,
        genre: rawType
    }
    listSinger.push(newSinger)
    saveData()
    renderData()
    nameOfSinger.value=""
    birthOfSinger.value=""
    followerOfSinger.value=""
    typeOfSinger.value=""
    nationalityOfSinger.value=""
})

const findIndex=(id)=>{
    let indexSearch=listSinger.findIndex((el)=>{
        return el.id===id
    })
    return indexSearch
}

let index
const update=(id)=>{
    let indexUp=findIndex(id)
    index=indexUp
    nameOfSinger.value=listSinger[index].name
    birthOfSinger.value=listSinger[index].birthDate
    followerOfSinger.value=listSinger[index].followers
    typeOfSinger.value=listSinger[index].genre
    nationalityOfSinger.value=listSinger[index].nationality
    btnAdd.style.display="none"
    btnCanncel.style.display="inline"
    btnUpdate.style.display="inline"
    titleForm.innerText="Cập nhật ca sĩ"
}

btnUpdate.addEventListener("click",()=>{
    listSinger[index].name = nameOfSinger.value;
    listSinger[index].birthDate = birthOfSinger.value;
    listSinger[index].followers = followerOfSinger.value;
    listSinger[index].genre = typeOfSinger.value;
    listSinger[index].nationality = nationalityOfSinger.value;
    nameOfSinger.value=""
    birthOfSinger.value=""
    followerOfSinger.value=""
    typeOfSinger.value=""
    nationalityOfSinger.value=""
    titleForm.innerText="Thêm ca sĩ mới"
    saveData()
    renderData()
})

const deleteSinger=(id)=>{
    let indexDel=findIndex(id)
    listSinger.splice(indexDel,1)
    saveData()
    renderData()
}
const findSingerByName=(e)=>{
    e.preventDefault()
    getData()
    let nameSinger=search.value.toLowerCase().trim()
    if(nameSinger==""){
        listSinger=listSinger
    }else{
        listSinger=listSinger.filter((el)=> el.name.toLowerCase().includes(nameSinger))
    }
    renderData()
}

btnSearch.addEventListener("click",findSingerByName)
search.addEventListener("keyup",findSingerByName)
cancelSearch.addEventListener("click",()=>{
    search.value=""
    renderData()
})

const sortListSinger=()=>{
    if(sortElement.value=="Mặc định"){
        getData()
    }else if(sortElement.value=="Tên A → Z"){
        listSinger=listSinger.toSorted((a,b)=>{
            return a.name.localeCompare(b.name, 'vi')
        })
    }else if(sortElement.value=="Tên Z → A"){
        listSinger=listSinger.toSorted((a,b)=>{
            return b.name.localeCompare(a.name, 'vi')
        })
    }else if(sortElement.value=="Follower giảm dần"){
        listSinger=listSinger.toSorted((a,b)=>{
            return b.followers-a.followers
        })
    }else if(sortElement.value=="Follower tăng dần"){
        listSinger=listSinger.toSorted((a,b)=>{
            return a.followers-b.followers
        })
    }else {
        listSinger=listSinger.toSorted((a,b)=>{
            return a.nationality.localeCompare(b.nationality, 'vi')
        })
    }
    renderData()
}
 
sortElement.addEventListener("change",sortListSinger)