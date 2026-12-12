import React from "react";

class UserClass extends React.Component {
  constructor(props) {
   
    super(props);

    this.state = {
        count: 0,   
        count2: 2,
        userinfo: {}
    };
     console.log(this.props.name + " Child constructor");
  }

 async componentDidMount() {
    console.log(this.props.name + " Child componentDidMount");
    const data = await fetch("https://dummyjson.com/users/1");
    const userData = await data.json();
    console.log(userData);
    this.setState({
        userinfo: userData
    });
  }

  componentDidUpdate() {
    console.log("Child componentDidUpdate");
  }

  componentWillUnmount() {
    console.log("Child componentWillUnmount");
  }
  
  render() {
    console.log(this.props.name + " Child render");
    const { name, email, age } = this.props;
    const {count, count2, userinfo} = this.state;
     return(
     <div className="user-card">
      <h3>Name : {userinfo.firstName} {userinfo.lastName}</h3>
      <p>Email: {userinfo.email}</p>
      <p>Age: {userinfo.age}</p>
      <p>Count: {count}</p>
      <p>Count2: {count2}</p>
      <button onClick={() => this.setState({
        count: count + 1,
        count2: count - 1
      })}>Increment</button>
    </div>
    );
  }
}

export default UserClass;
