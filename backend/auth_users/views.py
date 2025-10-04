from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.serializers import ValidationError
from auth_users.serializers import UserSerializer

# Create your views here.
class SignUpView(APIView):

    def post(self, request):
        data = request.data
        print(data)
        serializer = UserSerializer(data = data)
        try:
            serializer.is_valid(raise_exception = True)
            serializer.save()
            return Response({
                "message" : "user created successfull",
                "data" : serializer.data
            }, status = status.HTTP_201_CREATED)
        except ValidationError as e:
            print(e)
            return Response({
                "message" : "Something went wrong",
                # "error" : e.error_message
            }, status = status.HTTP_400_BAD_REQUEST)
        