<?php
class Validator {

    public static function validateFirstName($v) {
        return empty($v) ? 'First Name is required' : null;
    }

    public static function validateLastName($v) {
        return empty($v) ? 'Last Name is required' : null;
    }

    public static function validateEmail($v) {
        if(empty($v)) return 'Email is required';
        if(!filter_var($v, FILTER_VALIDATE_EMAIL)) return 'Invalid email';
        return null;
    }

    public static function validatePassword($v) {
        return empty($v) ? 'Password is required' : null;
    }

    public static function validateConfirmPassword($p, $c) {
        if(empty($c)) return 'Confirm Password is required';
        if($p !== $c) return 'Passwords do not match';
        return null;
    }

    public static function validateDob($v) {
        if(empty($v)) return 'Date of Birth is required';
        $dob = new DateTime($v);
        $today = new DateTime();
        $age = $today->diff($dob)->y;
        if ($age < 18) return 'You must be at least 18 years old';
        return null;
    }
}
