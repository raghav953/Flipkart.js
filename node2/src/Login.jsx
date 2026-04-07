import React from "react";
import { Button, Checkbox, Form, Input } from "antd";

const Login = () => {
  // antd here js funtion
  const onFinish = (values) => {
    console.log("Success:", values);
  };

  return (
    <>
      <div className="h-[60px] bg-[#2874f0] flex justify-evenly items-center text-[white]">
        <div className="text-[white]  @apply text-[20px] font-bold">
          Flipkart
        </div>
        <div className="">
          <input
            type="text"
            placeholder="Search for Prodect,Brands & More"
            className="bg-[white] text-[black] h-[40px] w-[300px]"
          />
        </div>
        <div className="bg-[white] text-[black] h-[30px] w-[100px] flex justify-center">
          <button>Login</button>
        </div>
        <div>Become A Seller</div>
        <div>More</div>
        <div>Cart</div>
      </div>
      {/* paneel 2 */}
      <div className="flex justify-evenly items-center text-extrabold h-[40px] border-1 border-solid border-[black];">
        <div>Electronics</div>
        <div>TV & Application</div>
        <div>Men</div>
        <div>Women</div>
        <div>Baby & Kids</div>
        <div>Home & Furniture</div>
        <div>Sports,Books & More</div>
        <div>Flights</div>
        <div>Offer Zone</div>
      </div>
      {/* Main Box */}
      <div className="flex justify-center items-center">
        <div className="w-[300px] h-[600px] bg-[#2874f0] mt-[15px] mb-[15px] ml-[15px] text-[white]">
          <p className="text-[25px] font-[extrabold] pt-[35px] pl-[25px]">
            Login
          </p>
          <p className="pl-[25px]">Get access to your Orders,</p>
          <p className="pl-[25px]"> Wishlist and Recommendations</p>
        </div>
        <div className="w-[450px] h-[600px] border-0.5 border solid black mt-[35px] mb-[35px] pt-14 pb-4 px-[35px]">
          {/* <input
            className="h-[30px] w-[100%] border-0 pb-[15px]"
            type="text"
            placeholder="Enter Email/Mobile Number"
          /> */}
          <Form onFinish={onFinish}>
            <Form.Item
              label="Username"
              name="username"
              rules={[
                { required: true, message: "Please input your username!" },
              ]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              label="Password"
              name="password"
              rules={[
                { required: true, message: "Please input your password!" },
              ]}
            >
              <Input.Password />
            </Form.Item>

            {/* <Form.Item name="remember" valuePropName="checked" label={null}>
              <Checkbox>Remember me</Checkbox>
            </Form.Item> */}

            <Form.Item label={null}>
              <Button
                type="primary"
                htmlType="submit"
                className="h-[40px] w-[100%] bg-[#fb641b] mt-[20px]"
              >
                Request OTP
              </Button>
            </Form.Item>
          </Form>
          <div className="text-[#878787] text-xs font-normal flex justify-center m-[10px]">
            By continuing, you agree to Flipkart's
            <a target="_blank" href="/pages/terms">
              Terms of Use
            </a>
            and
            <a target="_blank" href="/pages/privacypolicy">
              Privacy Policy
            </a>
          </div>
          {/* <button className="h-[40px] w-[100%] bg-[#fb641b] mt-[20px]">
            Request OTP
          </button> */}
        </div>
      </div>
    </>
  );
};

export default Login;
