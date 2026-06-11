import {makeAutoObservable} from "mobx";

class isAuth{
    auth = !!localStorage.getItem("auth");
    constructor(){
        makeAutoObservable(this);
    }

    setTrue(){
        this.auth = true;
    }

    setFalse(){
        this.auth = false;
    }
}

export default new isAuth();