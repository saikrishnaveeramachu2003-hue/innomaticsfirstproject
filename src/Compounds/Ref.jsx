
import { useRef } from "react";

function REF() {

    const nameRef = useRef(null);

    function handleClick() {

        nameRef.current.focus();

        console.log(nameRef.current.value);
    }

    return (
        <div className="container mt-5">

            <input
                type="text"
                ref={nameRef}
                className="form-control"
                placeholder="Enter your name"
            />

            <button
                className="btn btn-primary mt-3"
                onClick={handleClick}
            >
                Focus Input
            </button>

            <div>
                <h1>Name: {nameRef.current?.value}</h1>
            </div>

        </div>
    );
}

export default REF;
