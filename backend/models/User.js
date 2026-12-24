const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  passwordHash: {
    type: String,
    required: true
  },
  role: {
    type: String,
    required:true,
    enum: ["student"],
    default: "student"
  },
  school:{
    type: String,
  },
  educationLevel : {
    type: String
  }
},{
  timestamps: true
});

module.exports = mongoose.model('User', userSchema);

/**
 // si on veut hasher dans le modele  
 userSchema.pre("save", async function () {

    if (!this.isModified("password")) {
        return;
    }

    this.password = await bcrypt.hash(this.password, 10);

});

Deux précautions importantes
- isModified() évite de hacher de nouveau un mot de passe inchangé.
- User.create() et document.save() déclenchent ce middleware, mais pas findByIdAndUpdate() ni findOneAndUpdate()
 
 */

