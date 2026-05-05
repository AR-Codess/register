from rest_framework import serializers
from django.contrib.auth.password_validation import validate_password
from .models import Owner

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=True, validators=[validate_password])
    password_confirmation = serializers.CharField(write_only=True, required=True)

    class Meta:
        model = Owner
        fields = ('outlet_id', 'username', 'email', 'full_name', 'phone_number',
                  'source_info', 'referral_code', 'password', 'password_confirmation')

    def validate(self, attrs):
        if attrs['password'] != attrs['password_confirmation']:
            raise serializers.ValidationError({"password_confirmation": "Password confirmation does not match."})
        return attrs

    def create(self, validated_data):
        validated_data.pop('password_confirmation')
        user = Owner.objects.create_user(**validated_data)
        return user


class LoginSerializer(serializers.Serializer):
    outlet_id = serializers.CharField()
    username = serializers.CharField()
    password = serializers.CharField()