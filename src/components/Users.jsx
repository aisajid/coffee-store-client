import { useState } from "react";
import { useLoaderData } from "react-router";
import Swal from 'sweetalert2'


const Users = () => {
    const loadedUsers = useLoaderData();
    const [users, setUsers] = useState(loadedUsers);
    console.log(loadedUsers);

    const handleDeleteUser = (id) => {
        console.log(id);
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`https://coffee-store-server-three-indol.vercel.app/user/${id}`, {
                    method: 'DELETE',
                })
                    .then(res => res.json())
                    .then(data => {
                        console.log(data);
                        if (data.deletedCount > 0) {
                            const remaining = users.filter(user => user._id !== id);
                            setUsers(remaining);
                            Swal.fire({
                                title: "Deleted!",
                                text: "User has been deleted.",
                                icon: "success"
                            });
                        }

                    })
            }
        });
    }
    return (
        <div>
            <h2>Users: {loadedUsers.length}</h2>
            <div>
                <div className="overflow-x-auto">
                    <table className="table">
                        {/* head */}
                        <thead>
                            <tr>
                                <th></th>
                                <th>Email</th>
                                <th>Created At</th>
                                <th>lastLoggedAt</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                users.map((user, idx) =>
                                    <tr key={user?._id} className="hover:bg-base-300">
                                        <th>{idx + 1}</th>
                                        <td >{user?.email}</td>
                                        <td>{user?.createdAt}</td>
                                        <td>{user?.lastLoggedAt}</td>
                                        <td><button onClick={() => handleDeleteUser(user._id)} className="btn">X</button></td>

                                    </tr>)
                            }
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Users;