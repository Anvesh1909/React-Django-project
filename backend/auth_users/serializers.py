from rest_framework import serializers
from django.contrib.auth.models import User
from rest_framework.serializers import ValidationError


class UserSerializer(serializers.ModelSerializer):

    
    class Meta:
        model = User
        fields = ('id', 'username', 'password', 'email', 'first_name', 'last_name')
        write_only_fields = ('password',)
        read_only_fields = ('id',)

    def validate(self, data):
        user = User.objects.filter(username = data['username'])
        if user:
            raise ValidationError("username already exists")
        password = data['password']
        if len(password) < 8:
            raise ValidationError("password shoulbe be minimum 8 charecters")
        return data

    def create(self, validated_data):

        user = User.objects.create(
            username=validated_data['username'],
            email=validated_data['email'],
            first_name=validated_data['first_name'],
            last_name=validated_data['last_name']
        )

        user.set_password(validated_data['password'])
        user.save()

        return user