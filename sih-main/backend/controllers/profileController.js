import User from '../models/User.js';

// @desc    Get public profile of any alumni
// @route   GET /api/alumni/profile/:id
// @access  Public
export const getPublicProfile = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id).select('-password -__v');
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Alumni profile not found'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        profile: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          employmentStatus: user.employmentStatus,
          batch: user.batch,
          course: user.course,
          company: user.company,
          position: user.position,
          location: user.location,
          bio: user.bio,
          linkedin: user.linkedin,
          github: user.github,
          portfolio: user.portfolio,
          createdAt: user.createdAt
        }
      }
    });

  } catch (error) {
    console.error('Get public profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// @desc    Get current user's profile
// @route   GET /api/alumni/profile
// @access  Private
export const getMyProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password -__v');
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Profile not found'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        profile: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          employmentStatus: user.employmentStatus,
          batch: user.batch,
          course: user.course,
          company: user.company,
          position: user.position,
          location: user.location,
          bio: user.bio,
          linkedin: user.linkedin,
          github: user.github,
          portfolio: user.portfolio,
          createdAt: user.createdAt
        }
      }
    });

  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// @desc    Update current user's profile
// @route   PUT /api/alumni/profile
// @access  Private
export const updateProfile = async (req, res) => {
  try {
    console.log('Update profile request body:', req.body);
    console.log('User ID:', req.user.id);
    
    const {
      name,
      employmentStatus,
      batch,
      course,
      company,
      position,
      location,
      bio,
      linkedin,
      github,
      portfolio
    } = req.body;

    const updateData = {};
    
    // Allow empty strings to clear fields, but check for undefined/null
    if (name !== undefined) updateData.name = name;
    if (employmentStatus !== undefined) updateData.employmentStatus = employmentStatus;
    if (batch !== undefined) updateData.batch = batch;
    if (course !== undefined) updateData.course = course;
    if (company !== undefined) updateData.company = company;
    if (position !== undefined) updateData.position = position;
    if (location !== undefined) updateData.location = location;
    if (bio !== undefined) updateData.bio = bio;
    if (linkedin !== undefined) updateData.linkedin = linkedin;
    if (github !== undefined) updateData.github = github;
    if (portfolio !== undefined) updateData.portfolio = portfolio;

    console.log('Update data:', updateData);

    const user = await User.findByIdAndUpdate(
      req.user.id,
      updateData,
      { new: true, runValidators: true }
    ).select('-password -__v');

    console.log('Updated user:', user);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: {
        profile: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          employmentStatus: user.employmentStatus,
          batch: user.batch,
          course: user.course,
          company: user.company,
          position: user.position,
          location: user.location,
          bio: user.bio,
          linkedin: user.linkedin,
          github: user.github,
          portfolio: user.portfolio,
          createdAt: user.createdAt
        }
      }
    });

  } catch (error) {
    console.error('Update profile error:', error);
    
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors
      });
    }

    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};
