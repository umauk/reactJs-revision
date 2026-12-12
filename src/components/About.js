import User from './User';
import UserClass from './UserClass';
import React from 'react';


class About extends React.Component {
    constructor(props){
        super(props);
        console.log("Parent constructor");
    }

    componentDidMount(){
        console.log("Parent componentDidMount");
    }
    render() {
        console.log("Parent render");
        return (
        <>
         <div>
            <h1>About Us</h1>
            <p>This is the about page</p>
            {/* <User name="Uday" email="uday@example.com" age={25} /> */}
            <UserClass name="Uday" email="uday@example.com" age={25} />
             <UserClass name="yeswanth" email="yeswanth@example.com" age={30} />
        </div>
        </>
    );
    }
}

export default About;