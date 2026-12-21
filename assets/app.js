const cl = console.log;

const studentForm = document.getElementById('studentForm');
const nameControl = document.getElementById('name');
const emailControl = document.getElementById('email');
const mobileControl = document.getElementById('mobile');
const yearControl = document.getElementById('year');
const courseControl = document.getElementById('course');
const feesControl = document.getElementById('fees');
const studentContainer = document.getElementById('studentContainer');
const submitBtnControl = document.getElementById('submitBtn');
const updateBtnControl = document.getElementById('updateBtn');
const addBtnControl = document.getElementById('addBtn');

let stdArr = [
    {
        stdId:101,
        name : 'Neha Bora',
        email : 'neb@gmail.com',
        mobile : '2345678927',
        year : 'First year',
        course : 'Computer',
        fees: 'Completed'
    },
    {
        stdId:102,
        name : 'Nilesh Kadu',
        email : 'nik@gmail.com',
        mobile : '8987654345',
        year : 'Second year',
        course : 'Electronics',
        fees: 'pending'
    },
    {
        stdId:103,
        name : 'Mina Laksh',
        email : 'mil@gmail.com',
        mobile : '5678954323',
        year : 'Third year',
        course : 'Electrical',
        fees: 'completed'
    }
];

// Local storage

if(localStorage.getItem(stdArr)){
    stdArr = JSON.parse(localStorage.getItem('stdArr'))
}else{
    localStorage.setItem('stdArr',JSON.stringify(stdArr))
}

// Read functionality
 function createTable(arr) {
    let result = '';
    arr.forEach((ele,i)=>{
        result += `
                  <tr>
                     <td>${i+1}</td>
                     <td>${ele.name}</td>
                     <td>${ele.email}</td>
                     <td>${ele.mobile}</td>
                     <td>${ele.year}</td>
                     <td>${ele.course}</td>
                     <td>${ele.fees}</td>
                     <td>
                        <button class='btn btn-sm btn-outline-success'
                            data-id='${ele.stdId}' onclick = 'onEdit(this)'>Edit
                        </button>
                     </td>

                     <td>
                        <button class='btn btn-sm btn-outline-danger'
                            data-id='${ele.stdId}' onclick = 'onRemove(this)'>Remove
                        </button>
                     </td>
                  </tr>
                  `
             })

             studentContainer.innerHTML = result
 }
 createTable(stdArr)

 // create 
function onAddBtn(eve){
    eve.preventDefault()

    let stdObj = {
        name: nameControl.value,
        email: emailControl.value,
        mobile: mobileControl.value,
        year: yearControl.value,
        course: courseControl.value,
        fees: feesControl.value,
        stdId: crypto.randomUUID()
    }
    cl(stdObj)
    stdArr.push(stdObj)
    studentForm.reset()
    localStorage.setItem('stdArr',JSON.stringify(stdArr))
    createTable(stdArr)

    Swal.fire({
        title : `Student added successfully!!!`,
        icon: 'success',
        timer: 3000
    })
}

// Remove function

function onRemove(s){
    let getConfirm = confirm('Are you sure');
    if(getConfirm){
        let REMOVE_ID = s.getAttribute('data-id');
        cl(REMOVE_ID);

        let removeIndex = stdArr.findIndex(t=>{
            return t.stdId == REMOVE_ID;
        });

        stdArr.splice(removeIndex,1);
        localStorage.setItem('stdArr',JSON.stringify(stdArr))

        createTable(stdArr);
        studentForm.reset();

        Swal.fire({
            title: `student Deleted Successfuly`,
            icon: 'success',
            timer: 2000
        });
    }
}

// Edit function

function onEdit(element){
    let EDIT_ID = element.getAttribute('data-id')
    cl(EDIT_ID)
    let EDIT_OBJ = stdArr.find(student=>{
        return student.stdId == EDIT_ID;
    });

    cl(EDIT_OBJ)

    studentForm.setAttribute('edit-id',EDIT_ID);
    
    nameControl.value = EDIT_OBJ.name;
    emailControl.value = EDIT_OBJ.email;
    mobileControl.value = EDIT_OBJ.mobile;
    yearControl.value = EDIT_OBJ.year;
    courseControl.value = EDIT_OBJ.course;
    feesControl.value = EDIT_OBJ.fees;

    addBtnControl.classList.add('d-none');
    updateBtn.classList.remove('d-none'); 

}

// update function

function onUpdateBtn(){
    let UPDATED_ID = studentForm.getAttribute('edit-id')

    let UPDATED_OBJ = {
        stdId: UPDATED_ID,
        name: nameControl.value,
        email: emailControl.value,
        mobile: mobileControl.value,
        year: yearControl.value,
        course: courseControl.value,
        fees: feesControl.value
    }

    let getIndex = stdArr.findIndex(u=>{
        return u.stdId == UPDATED_ID
    });

    stdArr[getIndex] = UPDATED_OBJ;

    studentForm.removeAttribute('edit-id')
    cl(UPDATED_OBJ)

    localStorage.setItem('stdArr',JSON.stringify(stdArr));
    createTable(stdArr);
    studentForm.reset();


    updateBtn.classList.add('d-none');
    addBtnControl.classList.remove('d-none');

    

    Swal.fire({
        title: `Student updated successfully!`,
        icon: 'success',
        timer: 3000
    });

}


 studentForm.addEventListener('submit',onAddBtn)
 updateBtn.addEventListener('click',onUpdateBtn)