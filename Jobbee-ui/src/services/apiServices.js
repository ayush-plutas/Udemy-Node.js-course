import { apiRequest } from './api'

//1. auth realted services

//register user service
export function registerUser(userData) {
  // console.log('userData',userData)
  return apiRequest('/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  })
}

// login User 
export function loginUser(userData){
  return apiRequest('/login',{
    method:"POST",
    body:JSON.stringify(userData)
  })
}

//logout user
export function logoutUser(){
  return apiRequest('/logout',{
    method:"GET"
  })
}


//2. job serivces

//get all jobs service
export function getAllJobs(){
  return apiRequest('/jobs',{
    method:"GET"
  })
}

//published jobs by the user as employer
export function publishedJobs(){
  return apiRequest('/jobs/published',{
    method:"GET"
  })
}

//user applied jobs 
export function appliedJobs(){
  return apiRequest('/user/jobs/applied',{
    method:"GET",
  })
}

// delete job service 
export function deleteJob(jobId){
  return apiRequest(`/job/delete/${jobId}`,{
    method:"DELETE",
  })
}

// create job by employer
export function createJob(jobData){
  return apiRequest('/job/new',{ 
    method:"POST",
    body:JSON.stringify(jobData),
  })
}

// get single job by id (used to pre-fill Edit Job form)
export function getJobById(jobId){
  return apiRequest(`/job/${jobId}`,{
    method:"GET",
  })
}

// update existing job by id
export function updateJob(jobId, jobData){
  return apiRequest(`/job/${jobId}`,{
    method:"PUT",
    body:JSON.stringify(jobData),
  })
}



// 3. user services

//get logged-in user profile (works for all roles)
export function getUserProfile(){
  return apiRequest('/user',{
    method:"GET",
  })
}

//update logged-in user profile (name and email)
export function updateUserProfile(userData){
  return apiRequest('/user/update',{
    method:"PUT",
    body:JSON.stringify(userData),
  })
}


// job apply service
export function applyJob(jobId, file) {
  const formData = new FormData()
  formData.append('file', file)

  return apiRequest(`/job/${jobId}/apply`, {
    method: 'PUT',
    body: formData,
  })
}



//admin services to get all users
export function getAllUsers(){
  return apiRequest('/users' ,{
     method:'GET',
  })
}

//delete suer service for admin
export function deleteUser(userId){
  return apiRequest(`/user/${userId}/delete` ,{
     method:'DELETE',
  })
}
