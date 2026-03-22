import React from 'react'

const Login = () => {

    function log(){
console.log("you have logged in sucessfully")
alert("iam logged")
    }
  return (
    <>
      <div>Login</div>
      {/* <button onClick={log}>Login to page</button> */}
      <button onClick={() =>log()}>Login to page</button>
    </>
  );
}

export default Login;

// this is function component so use function
// <button onClick={log}>Login to page</button> if we use when load it print console 
//when click log button show msg -> use callback fn
