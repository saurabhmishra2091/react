const element = React.createElement("h1",{/*properties */id:"first" ,className:"Rahul", style:{backgroundColor:"blue"} },"hello everyone");
const element2 = React.createElement("h1",{/*properties */id:"second" ,className:"Raj", style:{backgroundColor:"blue"} },"hello ji");
const div1 = React.createElement('div',{},[element,element2]);
const Reactroot = React.createRoot(document.getElementById('root'));

// Reactroot.render(element);
Reactroot.render(div1); 