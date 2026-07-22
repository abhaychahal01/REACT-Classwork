import React,{Component} from "react";
export class Counter extends Component{
    constructor (props){
        super(props)
        this.state={
            count:0
        }
        // this.handleClick = this.handleClick.bind(this);
    }
     handleClick=()=>{
        this.setState({count: this.state.count+1})

    }
    render(){
        return (
            <>
            <h1>Welcome{this.props.name} to the countet class </h1>
            <button onClick={this.handleClick}> Count: {this.state.count}</button>
            </>
        )
    }
}