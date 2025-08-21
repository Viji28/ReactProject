import { useState } from "react"
import axios from "axios"

export const AddUsers = () => {

    const [users, setUsers] = useState([])

    const handleSubmit = (e) => {
        e.preventDefault()
        axios
            .post("https://jsonplaceholder.typicode.com/users")
            .then((res) => {
                console.log("User created successfully.")
                setUsers(res.data)
            })
            .catch((error) => {
                console.log(error)
            })

    }

    return(
        <div>
            <label className="col-fixed" style="width: 100px">User Name::</label>
            <input type="text" 
                placeholder="Enter your user name"
                required
                className="text-color surface-overlay p-2 border-1 border-solid surface-border border-round appearance-none outline-none focus:border-primary"
            />

            <label className="col-fixed">Email Id</label>
            <input type="email" 
                required
                placeholder="Enter your mail id here"
            />

            <label>City</label>
            <input type="text" 
                required
                placeholder="Enter your the city here"
            />

            <input type="button" value="Submit" onChange={handleSubmit}/>


            {
                users.map((user) =>
                    <li>My Name is `{user.name}`. <br /> {user.email} from the city `{user.address.city}`</li>
                )
            }

        </div>
    )
}