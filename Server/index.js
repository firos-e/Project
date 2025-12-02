const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const cors = require("cors");
const port = 5000;
const multer = require("multer");
const path = require("path");
const { type } = require("os");

app.use(cors());
app.use(express.json());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use("/uploads", express.static("uploads"));

const fs = require("fs");
const { ref } = require("process");
const { error } = require("console");
const uploadDir = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// storage config for multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // folder for images
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // unique filename
  }
});

const upload = multer({ storage: storage });



app.listen(port, () =>{
    try{
        console.log(`Server is Running on port ${port}`);
        mongoose.connect("mongodb+srv://firos:firos@cluster0.zd9k71n.mongodb.net/db_ebls");
        console.log("DB connected");
    }
    catch (err){
        console.error(err.message);
        process.exit(1);        
    }
});

//////////////////// ADMIN Schema Structure

const adminSchemaStructure = new mongoose.Schema({
    AdminName:{
        type: String,
        required: true,
    },
    AdminEmail: {
        type: String,
        required: true,
    },

    AdminPassword:{
        type: String,
        required: true,
    }
});

const Admin = new mongoose.model("adminCollection",adminSchemaStructure);

////////////////////  DISTRICT Schema Structure

const districtSchemaStructure = new mongoose.Schema({
    DistrictName:{
        type: String,
        required: true,
    }
});

const District = new mongoose.model("district_Collection",districtSchemaStructure);

app.post("/admin/district" , async (req,res)=>{
   try{
    const { DistrictName } = req.body;
    
    let newDistrict = await District.findOne({ DistrictName });
    
    if (newDistrict) {
        return res.json({ message : " already exists"});
    }

     newDistrict = new District({ DistrictName });

    await newDistrict.save();

    res.status(201).json({ message: "District added successfully" });
    
   }
   catch (err) {
    res.status(500).json({ error: err.message });
  }
})

app.get("/admin/district" , async (req,res) =>{
    try{
        const district = await District.find();
        res.json(district).status(200);
    }
    catch (err){
        console.error("Error in Code");
        res.send(err).status(500)
        
    }
})

app.delete("/admin/district/:id", async (req,res) =>{
    try{
        const ID = req.params.id;
        await District.findByIdAndDelete(ID); /// Delete the particular Item
        
        const district = await District.find();
        res.json(district);
    }
    catch (err) {
        res.send("Error in Code",err);
    }
})

////////////////////  PLACE Schema Structure

const placeShemaStruture = new mongoose.Schema({
    placeName:{
        type: String,
        required: true,
    },
    districtID:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"district_Collection",
        required: true,
    }
});

const Place = new mongoose.model("Place_Collection",placeShemaStruture);

app.post("/admin/place", async (req,res)=>{
    try{
        const { placeName,districtID } = req.body;
        const PlaceToSave = new Place({ placeName,districtID });
        await PlaceToSave.save();
        res.status(201).json({
            message : "Insertion successfull in backend",});
    }
    catch (err){
        console.error(err.message);
        res.status(500).json("Error in backend Insertion")
        
    }
});

app.get("/admin/place", async (req,res)=>{
    try{
        const ftchd_District = await Place.find().populate("districtID","DistrictName");
        res.status(201).json(ftchd_District);
    }
    catch (err){
        console.error("Error in backend fetching(place)",err);
        res.status(500).json(err);
        
    }
});

app.delete("/admin/place/:id", async (req,res)=>{
    try{
        const ID =  req.params.id;
        await Place.findByIdAndDelete(ID);

        const place = await Place.find();
        res.send(place);
    }
    catch (err){
        console.error("Error in deleting place (backend)",err);
        res.status(500).json(err);
        
    }
})
////////////////// BRAND Schema Structure

const brandSchemaStructure = new mongoose.Schema({
    brandName: {
        type: String,
        required: true,
    }
});

const Brand = new mongoose.model("Brand_Collection", brandSchemaStructure);

app.post("/admin/brand", async (req,res)=>{
    try{
        const { brandName } = req.body;
        const brand = new Brand({ brandName });
        await brand.save();
        res.status(201).send({ message: "insertion successfull in backend"})
    }
    catch(err){
        console.error(err.message);
        res.status(500).send("backend error in inserting place");
    }
});

app.get("/admin/brand", async (req,res)=>{
    try{
        const ftchedBrand = await Brand.find();
        res.send(ftchedBrand);
    }
    catch (err){
        res.status(500).json("error in backend fetching brand",err)
    }
});

app.get("/seller_home/sellerAddProduct", async (req,res)=>{
    try{
        const  [ brand, category ] = await  Promise.all([ Brand.find(), Category.find() ]);
        res.status(201).send({ brand, category })
    }
        catch(err){
        res.status(401).json("Backend Error",err)
    }
});

app.delete("/admin/brand/:id", async (req,res)=>{
    try{
        const ID = req.params.id;
        await Brand.findByIdAndDelete(ID);

        const brand = await Brand.find();
        res.send(brand);
    }
    catch (err){
        res.status(500).json("backend error in deleting brand",err)
    }
});

//////////////// CATEGORY Schema Sturture

const categorySchemaStructure = new mongoose.Schema({
    categoryName:{
        type: String,
        required: true,
    }
});

const Category = new mongoose.model("Category_Collection", categorySchemaStructure);


app.post("/admin/category", async (req,res)=>{
    try{
        const { categoryName } = req.body;
        const category = new Category({ categoryName });
        await category.save();
        res.status(201).send("inserting category in backend successfull")
    }
    catch (err){
        console.error(err.message);
        res.status(500).send("backend error in inserting category",err);
    }
});

app.get("/admin/category", async (req,res)=>{
    try{
        const ftchdCategory = await Category.find();
        res.json(ftchdCategory);
    }
    catch (err){
        res.status(500).send("error in backend",err)
    }
});


app.delete("/admin/category/:id", async (req,res)=>{
    try{
        const ID = req.params.id;
        await Category.findByIdAndDelete(ID);
        const category = await Category.find();
        res.send(category);
        }
    catch(err){
        console.error({messaage:"backend error in deleting cateogry"});
        res.status(500).send(err);
        
    }
})

///////////////////  SUB Category Schema

const SubcategortySchemaStructure = new mongoose.Schema({
    SubCategoryName: {
        type: String,
        required: true,
    },
    categoryID: {
        type: Number,
        required: true,
    }
});

const Subctgry = new mongoose.model("Sub_ctgry_collection",SubcategortySchemaStructure);

/////////////////// User Schema

const UserSchemaStructure = new mongoose.Schema({
    UserName:{
        type: String,
        required: true,
    },
    BirthDay:{
        type: Number,
        required: true,
    },
    Gender:{
        type:String,
        required: true,
    },
    UserEmail:{
        type: String,
        required: true,
    },
    UserPassword:{
        type: String,
        required: true,
    },
    UserContact:{
        type: Number,
        required: true,
    },
    
});

const User = new mongoose.model("User_collection",UserSchemaStructure);

app.post("/Register", async (req,res) =>{
    try{
        const { UserName,BirthDay,Gender,
            UserEmail,UserPassword,UserContact } = req.body;
        
        const user = new User({
            UserName,BirthDay,Gender,
            UserEmail,UserPassword,UserContact
        });
         await user.save();
         res.status(201).json("User Insertion Succesfull in Backend")
    }
    catch (err){
        console.error("error in backend user",err);
        res.status(401).send(err) 
    }
});


app.get("/user_home/:id" , async (req,res)=>{
    try{
        const fetchUser = await User.findById(req.params.id)

        if (fetchUser){
            res.send(fetchUser)
        }
        else{
            res.status(402).send({ message: "User not found" });
        }
    }
    catch (err){
        res.status(501).json("Backend Error",err);
    }
});

app.delete("/user_account/profile/:id", async (req,res)=>{
    try{
        await User.findByIdAndDelete(req.params.id);
        
        const user = await User.find();
        res.send(user).status(201);
    }
    catch (err){
        console.error("Backend Error",err);
        res.status(404).send(err);
        
    }
});

app.patch("/user_account/profile/:id", async (req,res)=>{
    try{
        const ID = req.params.id;
        const { UserName,UserEmail,UserContact } = req.body;
        const NewUserName = await User.findByIdAndUpdate(ID, 
                            {UserName,UserEmail,UserContact}, 
                            {new: true});
        res.status(201).json(NewUserName);
    }
    catch(err){
        console.error("Backend Error",err);
        res.status(501).json(err);
    }
});








/////////////////  Seller Schemas

const sellerSchemaStructure = new  mongoose.Schema({
    CompanyName:{
        type: String,
        required:true,
    },
    CompanyEmail:{
        type:String,
        required:true,
    },
    Password: {
        type: String,
        required: true,
    },
    ContactNumber:{
        type:Number,
        required:true,
    },
    CompanyAddress:{
        type:String,
        required:true,
    },
    companyProof:{
        type: String,
    },
});

const Seller = new mongoose.model("Seller_Collection",sellerSchemaStructure);

app.post("/seller_reg",upload.single("companyProof"), async (req,res) =>{
    try{
        const seller = new Seller({
          CompanyName: req.body.CompanyName,
          CompanyEmail: req.body.CompanyEmail,
          Password: req.body.Password,
          ContactNumber: req.body.ContactNumber,
          CompanyAddress: req.body.CompanyAddress,
          companyProof: req.file["companyProof"] ? "/uploads/" + req.file["companyProof"][0].filename : null,
        });
        
        await seller.save();
        res.status(201).send("Posting sucsessfull in backend");
    }
    catch (err){
        console.error(err.message);
        res.status(500).json("Backend error in posting seller",err);
 
    }
});

app.post("/seller_login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const seller = await Seller.findOne({
      CompanyEmail: email,
      Password: password,
    });

    const user = await User.findOne({
        UserEmail: email,
        UserPassword: password,
    })

    if (seller) {
      return res.status(200).json({
        id: seller._id,
        login: "Seller",
      });
    }
    else if(user){
        return res.status(200).send({ id: user._id, login: "User"});
    }
    else {
      return res.status(401).json({
        message: "Invalid credentials (backend)",
      });
    }
  } catch (err) {
    console.error("Error in backend login seller:", err);
    res.status(500).json({ error: err.message });
  }
});

app.get("/seller_home/:id", async (req,res)=>{
    try{
        const fetchSeller = await Seller.findById(req.params.id);
        if (fetchSeller){
            res.send(fetchSeller);
        }
        else{
            res.status(404).send({ messge: "Seller Not Found" });
        }
       
    }
    catch (err){
        res.status(500).send("Fetching error in backend",err)
    }
});

////////////////////  Product Schema

const ProductSchemaStructure = new mongoose.Schema({
    p_name:{
        type: String,
        required: true,
    },
    p_brand:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Brand_Collection",
        required: true,
    },
    p_sex:{
        type: String,
        required: true,
    },
    p_size:{
        type: [String],
        required: true,
    },
    p_category:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category_Collection",
        required: true,
    },
    p_color:{
        type: String,
        required: true,
    },
    p_stock:{
        type: Number,
        required: true,
    },
    p_details:{
        type: String,
        required: true,
    },
    p_price:{
        type: String,
        required: true
    },
    p_image1:{
        type: String,
    },
    p_image2:{
        type: String,
    },
    p_image3:{
        type:String,
    },
    p_image4:{
        type: String,
    },
    seller_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Seller_Collection",
        required: true
    },    
});

const Product = mongoose.model("Product_Collection", ProductSchemaStructure);

app.post("/seller_home/sellerAddProduct",
    upload.fields([
        { name: "p_image1", maxCount: 1},
        { name: "p_image2", maxCount: 1},
        { name: "p_image3", maxCount: 1},
        { name: "p_image4", maxCount: 1},
    ]), 
    async (req,res) =>{
        try{
            const {
                p_name,
                p_brand,
                p_sex,
                p_size,
                p_category,
                p_color,
                p_stock,
                p_details,
                p_price
            } = req.body;

    const getImagePath = (field) => req.files?.[field]?.[0] ? "/uploads/" + req.files[field][0].filename : null;

    const product = new Product({
        p_name,
        p_brand,
        p_sex,
        p_size: JSON.parse(p_size),
        p_category,
        p_color,
        p_stock,
        p_details,
        p_price,
        p_image1: getImagePath("p_image1"),
        p_image2: getImagePath("p_image2"),
        p_image3: getImagePath("p_image3"),
        p_image4: getImagePath("p_image4"),
        seller_id: req.body.seller_id

      });

      await product.save();
      res.status(201).json({ message: "Product Added Successfully", product })
        }
        catch (err){
            console.error("Bckend Erro",err);
            res.status(500).send(err);
        }
    }
 );

 app.get("/user_home", async (req,res)=>{
    try{
        
        const fetched_product = await Product.find()
         .populate([
            { path:"p_category", select:"categoryName"},
            { path:"p_brand", select:"brandName"}
         ])       
        res.status(200).send(fetched_product);
    }
    catch(err){
        console.error("Backend Error",err);
        res.status(500).send(err);
        
    }
 });

app.get("/product_home/:id", async (req,res)=>{
    try{
        const ID = req.params.id;

        const fetch_product = await Product.findById(ID)
        .populate([
            {path: "p_category", select: "categoryName"},
            { path: "p_brand",  select: "brandName"}
        ])
        console.log(fetch_product);
        
        res.status(200).json(fetch_product);
    }
    catch (err){
        res.status(500).send({ message: "Backend Error"});
    }
});


////////////// Booking Schema Structure

const booking_schema = new mongoose.Schema({
        Date:{
            type: Date,
            required: true,
            default: Date.now
        },
        Amount:{
            type: Number,
            default: 0,
            required: true
        },
        Status:{
            type: Number,
            required: true,
            default: 0,
        },
        User_id:{
            type: mongoose.Schema.Types.ObjectId,
            ref: "User_collection",
        },
});

const Booking = mongoose.model("Booking_collection", booking_schema);


/////////////////   Cart Schema

const cart_schema = new mongoose.Schema({
    cart_status:{
        type: String,
        required: true
    },
    cart_quantity:{
        type: Number,
        required: true
    },
    product_id:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product_Collection",
    },
    Booking_id:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Booking_collection",
    },
    Selected_size: {
        type: [String],
        required: true
    },
    User_id:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User_collection"
    }
});

const Cart = mongoose.model("Cart_Collection",cart_schema);

app.post("/product_home", async (req, res) => {
  try {
    const { User_id, product_id, cart_status, cart_quantity, Selected_size, Amount } = req.body;

    // find or create booking
    let booking = await Booking.findOne({ User_id, Status: 0 });
    if (!booking) {
      booking = new Booking({
        User_id,
        Amount,
        Status: 0,
      });
      await booking.save();
    }

    // create cart item linked to that booking
    const cartItem = new Cart({
      product_id,
      Booking_id: booking._id,
      cart_status,
      cart_quantity,
      Selected_size,
      User_id
    });
    await cartItem.save();

    res.status(201).json({
      message: "Added to cart successfully",
      booking,
      cartItem,
    });
  } catch (err) {
    console.error("Backend Error:", err);
    res.status(500).json({ message: "Backend error", error: err.message });
  }
});


app.get("/user_cart/:User_id", async (req, res) => {
  try {
    const { User_id } = req.params;

    // 1️⃣ Find all bookings of this user that are *not* delivered (Status != 2)
    const activeBookings = await Booking.find({ User_id, Status: { $ne: 2 } });

    // 2️⃣ Get the IDs of active bookings
    const bookingIDs = activeBookings.map((b) => b._id);

    // 3️⃣ Find cart items linked to active bookings only
    const cart = await Cart.find({ Booking_id: { $in: bookingIDs } })
      .populate({
        path: "product_id",
        populate: { path: "p_brand", model: "Brand_Collection" },
      })
      .populate("Booking_id");

    // 4️⃣ Send response
    res.status(200).json({ booking: activeBookings, cart });
  } catch (error) {
    console.error("❌ Backend Error (Fetching Cart):", error);
    res
      .status(500)
      .json({ message: "Backend Error", error: error.message });
  }
});

app.delete("/user_cart/:id", async (req,res)=>{
    try{
        await Cart.findByIdAndDelete(req.params.id)
        res.status(200).json({ message: "Deleted"})
    }
    catch(error){
        res.status(500).json({ messge: "Backend error", error: error.massage});
    }
});

app.patch("/user_cart/:booking", async (req,res)=>{
    try{
        const booking_id = req.params.booking   ;
        const { Amount } = req.body;
        const New_Amount = await Booking.findByIdAndUpdate(booking_id,
            { Amount }, {new:true}
        )
        console.log(req.body);
        

        if (!New_Amount) {
      return res.status(404).json({ message: "Booking not found" });
    }

        res.status(200).json(New_Amount)
    }
    catch (err){
        res.status(500).json({ messaage: "Backend error",error: err.messaage})
    }
});

// app.post("/product_home", async (req,res)=>{
//     try{
//         const cart = new Cart({
//             cart_status: req.body.cart_status,
//             cart_quantity: req.body.cart_quantity,
//         })
//         await cart.save();
//         res.status(200).send(cart);
//     }
//     catch(error){
//         res.status(500).send({"Messege": error})
//     }
// })

///////////////////////// Cart Schema

// const cart_booking_Schema = new mongoose.Schema({
//     User_id:{
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "User_collection",
//     },
//     Product_id:{
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "Product_Collection",
//     }
// });

// const Cart_Booking = mongoose.model("Cart_booking_Collection", cart_booking_Schema);

// app.post("/product_home", async (req,res)=>{
//     try{
//         const { User_id, Product_id } = req.body;

//         const CartBooking = new Cart_Booking({ User_id,Product_id});

//         await CartBooking.save();

//         res.status(200).json(CartBooking);
//     }
//     catch (error){
//         res.status(500).send("Backend Error",error)
//     }
// });

const wishlistSchema = new mongoose.Schema({
    User_ID:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User_collection",
        required: true
    },
    Product_ID:{
        type : mongoose.Schema.Types.ObjectId,
        ref : "Product_Collection",
        required : true,
    },
    Selected_size: {
        type: String,
        required: true
    },
});

const Wishlist = mongoose.model("Wishlist_Collection",wishlistSchema);


app.post("/product_home/wishlist", async (req,res)=>{
    try{
        const { User_ID,Product_ID,Selected_size  } = req.body;
        const wishList = new Wishlist({User_ID,Product_ID,Selected_size });
        await wishList.save();
        res.status(200).json(wishList);
    }
    catch (error) {
        res.status(500).json({messaage: "Backend Error",error:error.messaage})
        
    }
});

app.get("/user_account/wishlist/:User_ID", async (req,res)=>{
    try{
        const { User_ID} = req.params;
        const wish = await Wishlist.find({User_ID}).populate({
            path: "Product_ID",
            populate:{ path: "p_brand", model: "Brand_Collection"}
        })
        res.status(200).json(wish);
    }
    catch (err){
        res.status(500).json({message: "Backend Erorr",error: err.message});
    }
});

app.delete("/user_account/wishlist/:id", async (req,res)=>{
    try{
        await Wishlist.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Deleted"});
        
    }
    catch (error){
        res.status(500).json({ message: "Backend Error",error:error.message})
    }
});

app.post("/user_account/wishlist/addToCart/:id", async (req, res) => {
  try {
    // 1️⃣ Find the wishlist item
    const wishItem = await Wishlist.findById(req.params.id).populate("Product_ID");

    if (!wishItem) {
      return res.status(404).json({ message: "Wishlist item not found" });
    }

    // 2️⃣ Create a booking entry
    const booking = new Booking({
      User_id: wishItem.User_ID,
      Amount: wishItem.Product_ID.p_price, // use product price
      Status: "Pending",
    });
    await booking.save();

    // 3️⃣ Create a cart entry
    const cartItem = new Cart({
      cart_status: "active",
      cart_quantity: 1,
      product_id: wishItem.Product_ID._id,
      Booking_id: booking._id,
      Selected_size: "M", // You can replace this with user-chosen size later
    });
    await cartItem.save();

    // 4️⃣ Remove from wishlist (optional)
    await Wishlist.findByIdAndDelete(req.params.id);

    // 5️⃣ Respond
    res.status(200).json({
      message: "Moved from wishlist to cart successfully",
      booking,
      cartItem,
    });
  } catch (err) {
    console.error("Backend Error (Add to Cart):", err);
    res.status(500).json({ message: "Backend Error", error: err.message });
  }
});



app.put("/payment/:id", async (req, res) => {
  try {
    const booking_id = req.params.id;

    // Update booking status
    const updatedBooking = await Booking.findByIdAndUpdate(
      booking_id,
      { Status: 2 },
      { new: true }
    );

    // Mark all related cart items as ordered
    await Cart.updateMany({ Booking_id: booking_id }, { cart_status: "Ordered" });

    res.json(updatedBooking);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("server error");
  }
});


///////////////////  fetching Ordered Products


app.get("/user_account/orders/:User_id", async (req, res) => {
  try {
    const { User_id } = req.params;
    console.log("🟢 Fetching delivered orders for user:", User_id);

    // 1️⃣ Find delivered bookings (Status = 2)
    const deliveredBookings = await Booking.find({ User_id, Status: 2 });
    if (deliveredBookings.length === 0) {
      return res.status(200).json({ orders: [] });
    }

    // 2️⃣ Extract booking IDs
    const bookingIDs = deliveredBookings.map((b) => b._id);

    // 3️⃣ Find cart items for these bookings
    const cartItems = await Cart.find({ Booking_id: { $in: bookingIDs } })
      .populate({
        path: "product_id",
        populate: { path: "p_brand", model: "Brand_Collection" },
      })
      .populate("Booking_id"); // so we can access date

    // 4️⃣ Send combined data
    res.status(200).json({ orders: cartItems });
  } catch (error) {
    console.error("❌ Backend Error (Fetching Orders):", error);
    res
      .status(500)
      .json({ message: "Backend Error", error: error.message });
  }
});


//////////////// single purchasing

app.post("/product_home/payment", async (req,res)=>{
    try{

         const { User_id, product_id, cart_status, cart_quantity, Selected_size, Amount } = req.body;


        const new_booking = new Booking({
            User_id,
            Amount,
            Status: 2,
        });
        await new_booking.save();

        const new_cart = new Cart({
      product_id,
      Booking_id: new_booking._id,
      cart_status,
      cart_quantity,
      Selected_size,
      User_id
        });
        await new_cart.save();
        res.status(200).json({new_booking, new_cart});
    }
    catch(err){
        res.status(500).send({messaage: "Backend Error", error: err.messaage});
    }
});

///////////////// complaint collection

const complaintSchema = new mongoose.Schema({
    title:{
        type: String,
        required: true,
    },
    content:{
        type: String,
        required: true,
    },
    date:{
        type: Date,
        required: true,
        default: Date.now
    },
    reply:{
        type: String,
    },
    status:{
        type: Number,
        required:true,
    },
    user_id:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User_collection",
    },    
});

const Complaint = mongoose.model("Complaint_collection",complaintSchema);

app.post("/complaint", async (req, res) => {
  try {
    const { title, content, user_id } = req.body;

    const new_complaint = new Complaint({
      title,
      content,
      user_id,
      status: 0,
      date: new Date(),
      reply: ""
    });

    await new_complaint.save();

    res.status(200).json({
      message: "Complaint submitted successfully",
      complaint: new_complaint,
    });

  } catch (err) {
    res.status(500).json({
      message: "Backend Error",
      error: err.message,
    });
  }
});

app.get("/admin/complaint", async (req, res) => {
  try {
    const complaints = await Complaint.find()
      .populate("user_id", "UserName")  // optional: populate user info
      .sort({ date: -1 });                // newest first

    res.status(200).json({
      message: "All complaints fetched successfully",
      complaints,
    });

  } catch (err) {
    res.status(500).json({
      message: "Backend Error",
      error: err.message,
    });
  }
});

app.patch("/admin/complaint/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { reply } = req.body;

    const updated = await Complaint.findByIdAndUpdate(
      id,
      { reply, status: 1 },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Error updating complaint", error: err.message });
  }
});

app.get("/complaint/:uid", async (req, res) => {
    try {
        const uid = req.params.uid;

        // Only fetch complaints of this user + replied only
        const reply = await Complaint.find({
            user_id: uid,
            status: 1
        });

        res.status(200).json(reply);
        
    } catch (err) {
        res.status(500).json({ 
            message: "Backend Error", 
            error: err.message 
        });
    }
});


/////////////// SELLER 


app.get("/seller_home/sellerInventory/:sellerId", async (req, res) => {
  try {
    const sellerId = req.params.sellerId;

    const products = await Product.find({ seller_id: sellerId });

    if (!products || products.length === 0) {
      return res.status(200).json([]);  // return empty array
    }

    res.status(200).json(products);

  } catch (err) {
    res.status(500).json({
      message: "Backend error",
      error: err.message
    });
  }
});

// Delete a product from seller inventory
app.delete("/seller_home/sellerInventory/:id", async (req, res) => {
  try {
    const productId = req.params.id;

    // 1️⃣ Delete the product by ID
    const deletedProduct = await Product.findByIdAndDelete(productId);

    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    // 2️⃣ Optionally, fetch remaining products for the seller
    const sellerId = deletedProduct.seller_id;
    const remainingProducts = await Product.find({ seller_id: sellerId });

    // 3️⃣ Respond with updated list
    res.status(200).json(remainingProducts);

  } catch (err) {
    console.error("Error deleting product:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});


////// order page 


app.get("/seller_home/sellerorders/:seller_id", async (req, res) => {
  try {
    const sellerId = req.params.seller_id;

    // 1️⃣ Fetch cart items that are ordered and populate Product + Seller + Booking
    const cartItems = await Cart.find()
      .populate({
        path: "product_id",
        populate: [
          { path: "p_brand", model: "Brand_Collection" },
          { path: "seller_id", model: "Seller_Collection" } // seller info
        ],
      })
      .populate("Booking_id");

    // 2️⃣ Filter only items where booking is completed and seller matches
    const sellerItems = cartItems.filter(
      (item) =>
        item.Booking_id?.Status === 2 && // booking completed
        item.product_id?.seller_id?._id?.toString() === sellerId
    );

    // 3️⃣ Build final response
    const sellerProducts = sellerItems.map((item) => ({
      product: item.product_id,
      orderedDate: item.Booking_id?.Date,
    }));

    return res.json({
      sellerId,
      count: sellerProducts.length,
      orders: sellerProducts,
    });

  } catch (err) {
    console.error("Error fetching seller orders:", err);
    res.status(500).json({ message: "Server Error" });
  }
});







