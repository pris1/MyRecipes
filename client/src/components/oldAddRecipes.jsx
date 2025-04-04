// import React, { useState } from 'react';
// import axios from 'axios';

// function AddRecipes() {
//   //Single State Object useState initializes the state [recipeInfo] with an object,
//   const [recipeInfo, setRecipeInfo] = useState({
//     recipeTitle: '',
//     recipeCategory: '',
//     ingredients: '',
//     steps: '',
//     recipeImage: '', //recipeImage: This field is used to store a URL if the user selects the "URL" option for the image type.
//     recipeImageFile: null, // For storing file input or This field is used to store the uploaded file if the user selects the "File Upload" option for the image type.
//     imageType: 'url', // Default to URL or imageType: This state decides whether to show the image as a URL input or a file input (it has two options: 'url' or 'image_upload').
//     sourceType: '',
//     author: '',
//   });

//   function handleChange(e) {
//     //we need to extract the value but the name is necessary here to identify this input value out of many
//     let { name, value } = e.target;

//     //Auto detect image type
//     if (name === 'recipeImage') {
//       const isUrl = value.startsWith('http'); //simple check fo urls
//       setRecipeInfo({
//         ...recipeInfo,
//         [name]: value,
//         imageType: isUrl ? 'url' : recipeInfo.imageType, //Auto set type
//       });
//     } else {
//       setRecipeInfo({ ...recipeInfo, [name]: value });

//       // Update the recipeInfo object in the state
//       //The name attribute helps you identify which field is being updated, and the value is the data entered or selected.
//       setRecipeInfo({ ...recipeInfo, [name]: value });
//     }
//   }

//   function handleFileChange(e) {
//     //get the file object
//     const file = e.target.files[0];
//     //store the uploaded file and set the imageType to image to 'image_upload'
//     if (file) {
//       setRecipeInfo({
//         ...recipeInfo,
//         recipeImageFile: file,
//         recipeImage: URL.createObjectURL(file), // Display a preview for the image
//         imageType: 'image_upload', //mark as image upload
//       });
//     }
//   }

//   function handleImageTypeChange(e) {
//     const { value } = e.target;
//     setRecipeInfo({
//       ...recipeInfo,
//       imageType: value,
//       recipeImage: '',
//       recipeImageFile: null,
//     });
//   }

//   //handle form submission
//   async function createRecipe(e) {
//     e.preventDefault(); //dont submit the form unless we give you the data
//     console.log('Recipe Info:', recipeInfo);

//     //creating a new object with updated states eg updated recipeTitle

//     //validation logic
//     // Validation logic
//     if (
//       !recipeInfo.recipeTitle ||
//       !recipeInfo.recipeCategory ||
//       !recipeInfo.ingredients ||
//       !recipeInfo.steps ||
//       !recipeInfo.sourceType ||
//       !recipeInfo.author ||
//       (recipeInfo.imageType === 'url' && !recipeInfo.recipeImage) || // Require URL if imageType is 'url'
//       (recipeInfo.imageType === 'image_upload' && !recipeInfo.recipeImageFile) // Require file if imageType is 'image_upload'
//     ) {
//       alert('Please fill in all required fields.');
//       return; // Prevent form submission
//     }

//     //collect the data to send to the server
//     let newRecipeInfo = {
//       recipeTitle: recipeInfo.recipeTitle,
//       recipeCategory: recipeInfo.recipeCategory,
//       ingredients: recipeInfo.ingredients,
//       steps: recipeInfo.steps,
//       recipeImage: recipeInfo.recipeImage,
//       imageType: recipeInfo.imageType, //imageType: recipeInfo.imageType,
//       sourceType: recipeInfo.sourceType,
//       author: recipeInfo.author,
//     };

//     try {
//       let res = await axios.post(
//         'http://localhost:4000/recipes/create',
//         newRecipeInfo
//       );
//       console.log(res.data);
//       // Show an alert with the success message returned from the backend
//       if (res.data && res.data.msg) {
//         alert(res.data.msg); // Display the message from the backend
//       }
//     } catch (error) {
//       console.error('Error creating recipe:', error);
//       // You can also show an error alert if something goes wrong
//       alert('An error occurred while creating the recipe. Please try again.');
//     }
//   }
//   return (
//     <div>
//       <h1>Create a new recipe</h1>
//       <form onSubmit={createRecipe}>
//         {/* Recipe Title */}
//         <div>
//           <label htmlFor="recipeTitle">Recipe Title</label>
//           <input
//             type="text"
//             id="recipeTitle"
//             placeholder="e.g Cornish pasty"
//             name="recipeTitle"
//             value={recipeInfo.recipeTitle}
//             onChange={handleChange}
//           />
//         </div>
//         {/* Recipe Category */}
//         <div>
//           <label htmlFor="recipeCategory">Choose a category:</label>

//           <select
//             name="recipeCategory"
//             id="recipeCategory"
//             value={recipeInfo.recipeCategory} // Control the value
//             onChange={handleChange} //handle the change event
//           >
//             <option value="Breakfast">Breakfast</option>
//             <option value="Lunch">Lunch</option>
//             <option value="Dinner">Dinner</option>
//             <option value="Dessert">Dessert</option>
//             <option value="Soup">Soup</option>
//             <option value="Snack">Snack</option>
//           </select>
//         </div>
//         {/* Ingredients */}
//         <div>
//           <label htmlFor="ingredients">Ingredients</label>
//           <input
//             type="text"
//             id="ingredients"
//             placeholder="Enter e.g. tomato,onion, oil"
//             name="ingredients"
//             value={recipeInfo.ingredients}
//             onChange={handleChange}
//           />
//         </div>
//         {/* Steps */}
//         <div>
//           <label htmlFor="steps">Steps</label>
//           <input
//             type="text"
//             id="steps"
//             placeholder="Enter e.g. 1. Heat oil. 2 Cut onion."
//             name="steps"
//             value={recipeInfo.steps}
//             onChange={handleChange}
//           />
//         </div>
//         {/* Recipe Image */}
//         <div>
//           <label>Choose image type:</label>
//           <select
//             name="imageType"
//             value={recipeInfo.imageType}
//             onChange={handleImageTypeChange}
//           >
//             <option value="url">URL</option>
//             <option value="image_upload">File Upload</option>
//           </select>
//         </div>

//         {/* Image URL */}
//         {recipeInfo.imageType === 'url' && (
//           <div>
//             <label htmlFor="recipeImage">Recipe Image URL</label>
//             <input
//               type="text"
//               name="recipeImage"
//               value={recipeInfo.recipeImage || ''}
//               onChange={handleChange}
//               placeholder="Enter image URL"
//             />
//           </div>
//         )}

//         {/* Image File Upload */}
//         {recipeInfo.imageType === 'image_upload' && (
//           <div>
//             <label htmlFor="recipeImageFile">Upload Recipe Image</label>
//             <input
//               type="file"
//               name="recipeImageFile"
//               onChange={handleFileChange}
//             />
//             {recipeInfo.recipeImageFile && (
//               <div>
//                 <img src={recipeInfo.recipeImage} alt="Preview" width="100" />
//               </div>
//             )}
//           </div>
//         )}
//         {/* Source Type */}
//         <div>
//           <label htmlFor="sourceType">Choose a source type:</label>

//           <select
//             name="sourceType"
//             id="sourceType"
//             value={recipeInfo.sourceType}
//             onChange={handleChange}
//           >
//             <option value="typing">typing</option>
//             <option value="api">api</option>
//             <option value="ai_generated">ai_generated</option>
//             <option value="scanned_doc">scanned_doc</option>
//             <option value="email">email</option>
//             <option value="web_scraped">web_scraped</option>
//             <option value="voice_input">voice_input</option>
//             <option value="cookbook">cookbook</option>
//             <option value="social_media">social_media</option>
//             <option value="family_tradition">family_tradition</option>
//           </select>
//         </div>
//         {/* Author */}
//         {/* at the moment i do not have a token so i can put an author here but later when i have a token i will remove author totally here bcoz the userId will come from the token */}
//         <div>
//           <label htmlFor="author">Author</label>,
//           <input
//             type="text"
//             id="author"
//             placeholder="Enter e.g. Mary Petros"
//             name="author"
//             value={recipeInfo.author}
//             onChange={handleChange}
//           />
//         </div>
//         <button type="submit">Create Recipe</button>
//       </form>
//     </div>
//   );
// }

// export default AddRecipes;
