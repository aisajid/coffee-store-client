import { useLoaderData } from "react-router";
import Swal from "sweetalert2";

const UpdateCoffee = () => {
    const coffee = useLoaderData();
    const { _id, name, supplier, chef, taste, quantity, photoURL, category } = coffee;

    const handleUpdateCoffee = event => {
        event.preventDefault();
        const form = event.target;
        const name = form.name.value;
        const supplier = form.supplier.value;
        const chef = form.chef.value;
        const category = form.category.value;
        const taste = form.taste.value;
        const quantity = form.quantity.value;
        const photoURL = form.photoURL.value;
        const UpdatedCoffee = { name, supplier, chef, taste, quantity, photoURL, category };

        fetch(`https://coffee-store-server-three-indol.vercel.app/coffee/${_id}`, {
            method: 'PUT',
            headers: {
                'content-type': 'application/json',
            },
            body: JSON.stringify(UpdatedCoffee)
        })
            .then(res => res.json())
            .then(data => {
                console.log(data);
                if (data.modifiedCount) {
                    Swal.fire({
                        title: 'Success!',
                        text: 'Coffee Updated Successfully',
                        icon: 'success',
                        confirmButtonText: 'Okay'
                    })
                }
            })
    }

    console.log(coffee);
    return (
        <div className="bg-form-bg md:p-24 max-w-7xl">
            <h2 className="text-center text-3xl font-extrabold">Update Coffee: {name}</h2>

            <form onSubmit={handleUpdateCoffee} className="fieldset bg-form-bg border-base-300 rounded-box w-3xs md:w-2xl  border p-4 mx-auto">
                <div className="md:flex md:gap-4">
                    <div className="md:max-w-1/2 w-full">
                        <fieldset className="fieldset">
                            <label className="label text-form-header font-semibold text-lg" htmlFor="name" >Coffee Name</label>
                            <input type="text" name="name" className="input border-hidden outline-hidden w-full" placeholder="Enter coffee name" id="name" defaultValue={name} />
                        </fieldset>
                        <fieldset className="fieldset">
                            <label className="label text-form-header font-semibold text-lg" htmlFor="supplier">Supplier</label>
                            <input type="text" name="supplier" className="input border-hidden outline-hidden w-full" placeholder="Enter coffee supplier" id="supplier" defaultValue={supplier} />
                        </fieldset>
                        <fieldset className="fieldset">
                            <label className="label text-form-header font-semibold text-lg" htmlFor="category">Category</label>
                            <input type="text" name="category" className="input border-hidden outline-hidden w-full" placeholder="Enter coffee category" id="category" defaultValue={category} />
                        </fieldset>

                    </div>

                    <div className="md:max-w-1/2 w-full">
                        <fieldset className="fieldset">
                            <label className="label text-form-header font-semibold text-lg" htmlFor="chef">Chef</label>
                            <input type="text" name="chef" className="input border-hidden outline-hidden w-full" placeholder="Enter coffee chef" id="chef" defaultValue={chef} />
                        </fieldset>
                        <fieldset className="fieldset">
                            <label className="label text-form-header font-semibold text-lg" htmlFor="taste">Taste</label>
                            <input type="text" name="taste" className="input border-hidden outline-hidden w-full" placeholder="Enter coffee taste" id="taste" defaultValue={taste}/>
                        </fieldset>

                        <fieldset className="fieldset">
                            <label className="label text-form-header font-semibold text-lg" htmlFor="quantity">Available Quantity</label>
                            <input type="number" name="quantity" className="input border-hidden outline-hidden w-full" placeholder="Available Quantity" id="quantity" defaultValue={quantity} />
                        </fieldset>
                    </div>
                </div>

                <fieldset className="fieldset">
                    <label className="label text-form-header font-semibold text-lg" htmlFor="photoURL">Photo URL</label>
                    <input type="text" name="photoURL" className="input border-hidden outline-hidden w-full" placeholder="Enter photo URL" id="photoURL" defaultValue={photoURL} />
                </fieldset>

                <button className="btn bg-btn-bg border-2 border-btn-bg text-btn-text mt-4" type="submit">Update Coffee</button>

            </form>
        </div>
    );
};

export default UpdateCoffee;