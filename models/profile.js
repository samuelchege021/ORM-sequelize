import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';
import User from '../models/user.js';

const Profile = sequelize.define('Profile', {
  bio: {
    type: DataTypes.TEXT,
    allowNull: true,
    validate: {
      len: [0, 500],
    },
  },
  avatar: {
    type: DataTypes.STRING,
    allowNull: true,
    validate: {
      isUrl: true,
    },
  },


  // allow
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
}, {
  tableName: 'profiles',
  timestamps: true,
});

// Association
Profile.belongsTo(User, { foreignKey: 'userId' });

export default Profile;
