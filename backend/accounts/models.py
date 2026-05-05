from django.db import models
from django.contrib.auth.models import AbstractBaseUser, BaseUserManager, PermissionsMixin

class OwnerManager(BaseUserManager):
    def create_user(self, outlet_id, username, email, full_name, phone_number, password=None, **extra_fields):
        if not outlet_id:
            raise ValueError('ID Outlet wajib diisi')
        if not username:
            raise ValueError('Username wajib diisi')
        email = self.normalize_email(email)
        user = self.model(
            outlet_id=outlet_id,
            username=username,
            email=email,
            full_name=full_name,
            phone_number=phone_number,
            **extra_fields
        )
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, outlet_id, username, email, full_name, phone_number, password=None, **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        return self.create_user(outlet_id, username, email, full_name, phone_number, password, **extra_fields)


class Owner(AbstractBaseUser, PermissionsMixin):
    SOURCE_CHOICES = [
        ('google', 'Google'),
        ('facebook', 'Facebook'),
        ('instagram', 'Instagram'),
        ('teman', 'Teman'),
        ('lainnya', 'Lainnya'),
    ]

    outlet_id = models.CharField(max_length=100, unique=True)
    username = models.CharField(max_length=150, unique=True)
    email = models.EmailField(unique=True)
    full_name = models.CharField(max_length=255)
    phone_number = models.CharField(max_length=20, unique=True)
    source_info = models.CharField(max_length=50, choices=SOURCE_CHOICES, blank=True)
    referral_code = models.CharField(max_length=50, blank=True)
    is_active = models.BooleanField(default=True)
    is_staff = models.BooleanField(default=False)
    date_joined = models.DateTimeField(auto_now_add=True)

    objects = OwnerManager()

    USERNAME_FIELD = 'username'
    REQUIRED_FIELDS = ['outlet_id', 'email', 'full_name', 'phone_number']

    def __str__(self):
        return self.full_name