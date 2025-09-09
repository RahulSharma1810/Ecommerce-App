import React,{useEffect,useState} from "react";
import Layout from '../../components/Layout'
import AdminMenu from '../../components/Layout/AdminMenu'
import axios from 'axios'
import toast from "react-hot-toast";
import CategoryForm from "../../components/Form/CategoryForm";
import { Modal } from 'antd';
import { useAuth } from "../../context/Auth";
const CreateCategory = () => {
  const [categories,setCategories] = useState([]);
  const [name,setName] = useState("");
  const [visible,setVisible] = useState();
  const [selected,setSelected] = useState();
  const [updatedName,setUpdatedName] = useState("");
  //handle Form
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const {data} = await axios.post('http://localhost:8080/api/v1/admin/category/create-category',
        
        
        createData
      
   
    );
      if(data?.success){
        toast.success(`${name} is created`);
        getAllCategory();
      }else{
        toast.error(data.message)
      }
      
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong in input form");
      
    }

  }

  //get all cat
  const getAllCategory = async () => {
    try {
      const {data} = await axios.get('http://localhost:8080/api/v1/admin/category/get-category')
      
      if(data.success){
        setCategories(data.category);
      }
      
    } catch (error) {
      console.log(error)
      toast.error('Something went wrong in getting category')
    }
  }

  useEffect(() => {
    getAllCategory();
  },[])

  //update category
  const handleUpdate = async (e) => {
    console.log(updatedName || "Nothing found")
      e.preventDefault();
      try {
        const {data} = await axios.put(`http://localhost:8080/api/v1/admin/category/update-category/${selected._id}`,{name: updatedName}

        );
        if(data.success){
          console.log(data)
          toast.success(`${updatedName} is updated`)
          
          setSelected(null);
          setUpdatedName('');
          setVisible(false);
          getAllCategory();
        }else{
          toast.error(data.message)
        }
      } catch (error) {
        toast.error('Something went wrong')
        
      }
  }
  //delete category
  const handleDelete = async (id) => {
    
      try {
        const {data} = await axios.delete(`http://localhost:8080/api/v1/admin/category/delete-category/${id}`,

        );
        if(data.success){
          console.log(data)
          toast.success("category is deleted");
          getAllCategory();
        }else{
          toast.error(data.message);
        }
      } catch (error) {
        toast.error('Something went wrong')
        
      }
  }

  return (
    <Layout title={"Dashboard - Create Category"} >
      < div className="container-fluid mt-5" >
      <div className='row'>
        <div className='col-md-3'>
          <AdminMenu/>
        </div>
        <div className='col-md-9'>
          <h1>Manage Category</h1>
          <div className="p-3 w-50">
            <CategoryForm 
            handleSubmit={handleUpdate} 
            value={updatedName} 
            setValue={setUpdatedName}/>
          </div>
        <div className="w-75">
        <table className="table">
  <thead>
    <tr>
      <th scope="col">Name</th>
      <th scope="col">Actions</th>
    </tr>
  </thead>
  <tbody>
    {categories?.map((c) => (
  <tr key={c._id}>
    <td>{c.name}</td>
    <td>
      <button 
      className="btn btn-primary ms-2" 
      onClick={() =>  {setVisible(true) , setUpdatedName(c.name) 
        setSelected(c);
        
      }}>Edit</button>
      <button className="btn btn-danger ms-2" onClick={() => {handleDelete(c._id)}}>Delete</button>
    </td>
  </tr>
))}
        
</tbody>

  </table>
  </div>
  <Modal 
  onCancel={() => setVisible(false)} 
  footer={null}
  open={visible}>
      <form onSubmit={handleUpdate} >
          
            <input type="text" 
            className='form-control' 
            placeholder='Enter new category'
            value={updatedName}
            onChange={(e)=>{
              console.log(e.target.value)
              setUpdatedName(e.target.value)
            }}
                />
        
        <button type='submit' className='btn btn-primary mt-2'>Submit</button>
    </form>        
  </Modal>
  </div>
  </div>
  </div>
  </Layout>
  )}
     

export default CreateCategory