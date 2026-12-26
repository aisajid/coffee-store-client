import { FaEye, FaPen, FaTrash } from "react-icons/fa";
import { Link } from "react-router";
import Swal from "sweetalert2";

const CoffeeCard = ({ coffee, coffees, setCoffees }) => {
    const { _id, name, chef, taste, quantity, photoURL } = coffee;


    const handleDelete = (id) => {
        console.log(id);
        Swal.fire({
            title: "Are you sure?",
            text: "Are you sure that you want to delete it?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`https://coffee-store-server-three-indol.vercel.app/coffee/${id}`, {
                    method: 'DELETE',
                })
                    .then(res => res.json())
                    .then(data => {
                        console.log(data);
                        if (data.deletedCount > 0) {
                            Swal.fire({
                            title: "Deleted!",
                            text: "Your Coffee has been deleted.",
                            icon: "success"});

                            const remaining = coffees.filter(coffee => coffee._id !== id);
                            setCoffees(remaining);
                        }
                    })
            }
        });


    }




    return (
        <div className="card card-side bg-form-bg shadow-sm">
            <figure>
                <img
                    src={photoURL}
                    alt="Movie" />
            </figure>
            <div className="flex items-center justify-between w-full mx-4">
                <div>
                    <h2 className="card-title">Name: {name}</h2>
                    <h2 className="card-title">Taste: {taste}</h2>
                    <h2 className="card-title">Chef: {chef}</h2>
                    <h2 className="card-title">Quantity: {quantity}</h2>
                </div>

                <div className="flex flex-col space-y-4">
                    <button className="btn btn-square bg-eye-btn-bg text-white">
                        <FaEye></FaEye>
                    </button>
                    <Link to={`/updateCoffee/${_id}`}><button className="btn btn-square bg-edit-btn-bg text-white">
                        <FaPen></FaPen>
                    </button></Link>
                    <button onClick={() => handleDelete(_id)} className="btn btn-square bg-delete-btn-bg text-white">
                        <FaTrash></FaTrash>
                    </button>

                </div>
            </div>
        </div>
    );
};

export default CoffeeCard;