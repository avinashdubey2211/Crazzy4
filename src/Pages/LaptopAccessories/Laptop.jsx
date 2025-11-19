
import React, { useRef, useEffect } from "react";

const Laptop = () => {
  const boxRef = useRef(null);
 
  const product_deatils = [
    {
      id: 3641,
      Meta_Title: "ASUS Core i7 11th Gen -Thin and Light Laptop",
      Meta_Description: "ASUS Core i7 11th Gen -Thin and Light Laptop",
      Meta_Keyword: "ASUS Core i7 11th Gen -Thin and Light Laptop",
      bar_code: "5932783805563",
      bar_code_image:
        "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_sPVRC5i_IoM82HO.png",
      title: "ASUS Core i7 11th Gen -Thin and Light Laptop",
      HSN: "98652",
      sgst: 0.0,
      cgst: 0.0,
      igst: 0.0,
      quantity: 100.0,
      mrp: 80990.0,
      price: 80990.0,
      discount_percent: 0.0,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_28_V4KcnUf_uCrtcog.jpg",
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: true,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: true,
      admin_permission: "Approved",
      slug: "asus-core-i7-11th-gen-thin-and-light-laptop",
      lastedit_date: "2023-07-18T20:31:26.552189",
      overview: "None",
      videos: "None",
      description: "ASUS Core i7 11th Gen -Thin and Light Laptop",
      youtube_videos: null,
      store_id: 1,
      main_category: 27,
      sub_category: 195,
      sub_sub_category: null,
      brand_name: 243,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "80990.0",
      variant_id: "6052",
      variant_name:
        "ASUS Core i7 11th Gen -Thin and Light Laptop (Silver,16GB+512GB)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_28_V4KcnUf_uCrtcog.jpg",
      stock_sataus: "In-stock",
    },
    {
      id: 3640,
      Meta_Title:
        "ASUS VivoBook 15 (2022) Core i3 10th Gen -Thin and Light Laptop",
      Meta_Description:
        "ASUS VivoBook 15 (2022) Core i3 10th Gen -Thin and Light Laptop",
      Meta_Keyword:
        "ASUS VivoBook 15 (2022) Core i3 10th Gen -Thin and Light Laptop",
      bar_code: "5229422142289",
      bar_code_image:
        "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_jq8ZdiZ_ARmkN0v.png",
      title: "ASUS VivoBook 15 (2022) Core i3 10th Gen -Thin and Light Laptop",
      HSN: "98652",
      sgst: 0.0,
      cgst: 0.0,
      igst: 0.0,
      quantity: 100.0,
      mrp: 59990.0,
      price: 59990.0,
      discount_percent: 0.0,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_20_nSvpOgr_livQgMY.jpg",
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: true,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: true,
      admin_permission: "Approved",
      slug: "asus-vivobook-15-2022-core-i3-10th-gen-thin-and-light-laptop",
      lastedit_date: "2023-07-18T20:31:19.201187",
      overview: "None",
      videos: "None",
      description:
        "ASUS VivoBook 15 (2022) Core i3 10th Gen -Thin and Light Laptop",
      youtube_videos: null,
      store_id: 1,
      main_category: 27,
      sub_category: 195,
      sub_sub_category: null,
      brand_name: 243,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "59990.0",
      variant_id: "6051",
      variant_name:
        "ASUS VivoBook 15 (2022) Core i3 10th Gen -Thin and Light Laptop (Silver,16GB+512GB)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_20_nSvpOgr_livQgMY.jpg",
      stock_sataus: "In-stock",
    },
    {
      id: 3639,
      Meta_Title:
        "ASUS Vivobook 15 Touch Core i3 11th Gen -Thin and Light Laptop",
      Meta_Description:
        "ASUS Vivobook 15 Touch Core i3 11th Gen -Thin and Light Laptop",
      Meta_Keyword:
        "ASUS Vivobook 15 Touch Core i3 11th Gen -Thin and Light Laptop",
      bar_code: "7519534726773",
      bar_code_image:
        "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_5G49zIc_VaW4ukp.png",
      title: "ASUS Vivobook 15 Touch Core i3 11th Gen -Thin and Light Laptop",
      HSN: "98652",
      sgst: 0.0,
      cgst: 0.0,
      igst: 0.0,
      quantity: 100.0,
      mrp: 50990.0,
      price: 50990.0,
      discount_percent: 0.0,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_24_u6VL2S9_iXVKXIA.jpg",
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: true,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: true,
      admin_permission: "Approved",
      slug: "asus-vivobook-15-touch-core-i3-11th-gen-thin-and-light-laptop",
      lastedit_date: "2023-07-18T20:31:13.037257",
      overview: "None",
      videos: "None",
      description:
        "ASUS Vivobook 15 Touch Core i3 11th Gen -Thin and Light Laptop",
      youtube_videos: null,
      store_id: 1,
      main_category: 27,
      sub_category: 195,
      sub_sub_category: null,
      brand_name: 243,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "50990.0",
      variant_id: "6050",
      variant_name:
        "ASUS Vivobook 15 Touch Core i3 11th Gen -Thin and Light Laptop (Silver,8GB+512GB)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_24_u6VL2S9_iXVKXIA.jpg",
      stock_sataus: "In-stock",
    },
    {
      id: 3638,
      Meta_Title: "Nokia Tab T20 Tablet",
      Meta_Description: "Nokia Tab T20 Tablet",
      Meta_Keyword: "Nokia Tab T20 Tablet",
      bar_code: "6807786405074",
      bar_code_image:
        "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_oYBvxhk_GkHvFdl.png",
      title: "Nokia T20 Tablet",
      HSN: "98652",
      sgst: 0.0,
      cgst: 0.0,
      igst: 0.0,
      quantity: 10.0,
      mrp: 16999.0,
      price: 15499.0,
      discount_percent: 8.82,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_53_CFLaWoc_iW6DEJV.jpg",
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: true,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: true,
      admin_permission: "Approved",
      slug: "nokia-t20-tablet",
      lastedit_date: "2023-10-27T18:38:49.981352",
      overview: "",
      videos: "",
      description: "Nokia Tab T20 Tablet",
      youtube_videos: null,
      store_id: 1,
      main_category: 27,
      sub_category: 200,
      sub_sub_category: null,
      brand_name: 231,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "15499.0",
      variant_id: "6045",
      variant_name: " Nokia Tab T20 Tablet (Frost Blue, 32GB) (3GB RAM)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_53_CFLaWoc_iW6DEJV.jpg",
      stock_sataus: "In-stock",
    },
    {
      id: 3637,
      Meta_Title: "SAMSUNG Core i7 12th Gen - Thin and Light Laptop",
      Meta_Description: "SAMSUNG Core i7 12th Gen - Thin and Light Laptop",
      Meta_Keyword: "SAMSUNG Core i7 12th Gen - Thin and Light Laptop",
      bar_code: "3532026803831",
      bar_code_image:
        "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_R4lNTSY_444iAps.png",
      title: "SAMSUNG Core i7 12th Gen - Thin and Light Laptop",
      HSN: "98652",
      sgst: 0.0,
      cgst: 0.0,
      igst: 0.0,
      quantity: 100.0,
      mrp: 103490.0,
      price: 103490.0,
      discount_percent: 0.0,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_16_3eQUWZD_N70yIfl.jpg",
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: true,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: true,
      admin_permission: "Approved",
      slug: "samsung-core-i7-12th-gen-thin-and-light-laptop",
      lastedit_date: "2023-07-18T20:30:15.892507",
      overview: "",
      videos: "",
      description: "SAMSUNG Core i7 12th Gen - Thin and Light Laptop",
      youtube_videos: null,
      store_id: 1,
      main_category: 27,
      sub_category: 195,
      sub_sub_category: null,
      brand_name: 220,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "103490.0",
      variant_id: "6042",
      variant_name:
        "SAMSUNG Core i7 12th Gen - Thin and Light Laptop(Black , 8GB + 512GB)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_16_3eQUWZD_N70yIfl.jpg",
      stock_sataus: "In-stock",
    },
    {
      id: 3636,
      Meta_Title:
        "SAMSUNG Galaxy Book2 Core i5 12th Gen -Thin and Light Laptop",
      Meta_Description:
        "SAMSUNG Galaxy Book2 Core i5 12th Gen -Thin and Light Laptop",
      Meta_Keyword:
        "SAMSUNG Galaxy Book2 Core i5 12th Gen -Thin and Light Laptop",
      bar_code: "3581732418440",
      bar_code_image:
        "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_KmaDaFA_JWpZSLR.png",
      title: "SAMSUNG Galaxy Book2 Core i5 12th Gen -Thin and Light Laptop",
      HSN: "98652",
      sgst: 0.0,
      cgst: 0.0,
      igst: 0.0,
      quantity: 100.0,
      mrp: 88990.0,
      price: 88990.0,
      discount_percent: 0.0,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/store_prod/reply_image_W7ukVqn.jpg",
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: true,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: true,
      admin_permission: "Approved",
      slug: "samsung-galaxy-book2-core-i5-12th-gen-thin-and-light-laptop",
      lastedit_date: "2023-07-18T20:30:01.182324",
      overview: "",
      videos: "",
      description:
        "SAMSUNG Galaxy Book2 Core i5 12th Gen -Thin and Light Laptop",
      youtube_videos: null,
      store_id: 1,
      main_category: 27,
      sub_category: 195,
      sub_sub_category: null,
      brand_name: 220,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "88990.0",
      variant_id: "6040",
      variant_name:
        "SAMSUNG Galaxy Book2 Core i5 12th Gen -Thin and Light Laptop (Silver,16GB + 512GB)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/reply_image_W7ukVqn.jpg",
      stock_sataus: "In-stock",
    },
    {
      id: 3635,
      Meta_Title: "SAMSUNG Galaxy Tab S7+ Tablet",
      Meta_Description: "SAMSUNG Galaxy Tab S7+ Tablet",
      Meta_Keyword: "SAMSUNG Galaxy Tab S7+ Tablet",
      bar_code: "8719185218194",
      bar_code_image:
        "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_YQ2FhQC_tFUZLrV.png",
      title: "SAMSUNG Galaxy Tab S7+ Tablet",
      HSN: "98652",
      sgst: 0.0,
      cgst: 0.0,
      igst: 0.0,
      quantity: 100.0,
      mrp: 76990.0,
      price: 76990.0,
      discount_percent: 0.0,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_32_COFLBmM_lsh6aDp.jpg",
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: true,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: true,
      admin_permission: "Approved",
      slug: "samsung-galaxy-tab-s7-tablet",
      lastedit_date: "2023-07-18T20:29:47.846761",
      overview: "",
      videos: "",
      description: "SAMSUNG Galaxy Tab S7+ Tablet",
      youtube_videos: null,
      store_id: 1,
      main_category: 27,
      sub_category: 200,
      sub_sub_category: null,
      brand_name: 220,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "76990.0",
      variant_id: "6038",
      variant_name: "SAMSUNG Galaxy Tab S7+ Tablet (Black,6GB + 128GB)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_32_COFLBmM_lsh6aDp.jpg",
      stock_sataus: "In-stock",
    },
    {
      id: 3629,
      Meta_Title: "SAMSUNG Galaxy Tab A7 Lite Tablet",
      Meta_Description: "SAMSUNG Galaxy Tab A7 Lite Tablet",
      Meta_Keyword: "SAMSUNG Galaxy Tab A7 Lite Tablet",
      bar_code: "3422786663373",
      bar_code_image:
        "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_s36WCFr_6RCSgIY.png",
      title: "SAMSUNG Galaxy Tab A7 Lite Tablet",
      HSN: "98652",
      sgst: 0.0,
      cgst: 0.0,
      igst: 0.0,
      quantity: 100.0,
      mrp: 17500.0,
      price: 13450.0,
      discount_percent: 23.14,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/store_prod/reply_image_sSYKkNr.jpg",
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: true,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: true,
      admin_permission: "Approved",
      slug: "samsung-galaxy-tab-a7-lite-tablet",
      lastedit_date: "2023-07-18T20:29:55.436024",
      overview: "",
      videos: "",
      description: "SAMSUNG Galaxy Tab A7 Lite Tablet",
      youtube_videos: null,
      store_id: 1,
      main_category: 27,
      sub_category: 200,
      sub_sub_category: null,
      brand_name: 220,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "13450.0",
      variant_id: "6032",
      variant_name: "SAMSUNG Galaxy Tab A7 Lite Tablet(Grey , 3GB+32GB)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/crazzy_hub_11.jpg",
      stock_sataus: "In-stock",
    },
    {
      id: 3627,
      Meta_Title: "realme Pad X Tablet",
      Meta_Description: "realme Pad X Tablet",
      Meta_Keyword: "realme Pad X Tablet",
      bar_code: "1946748030765",
      bar_code_image:
        "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_SSvdyHA_tkDG7cR.png",
      title: "realme Pad X Tablet",
      HSN: "98652",
      sgst: 0.0,
      cgst: 0.0,
      igst: 0.0,
      quantity: 100.0,
      mrp: 44999.0,
      price: 27999.0,
      discount_percent: 37.78,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_36_qrvbFWU_ERhBnuX.jpg",
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: true,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: true,
      admin_permission: "Approved",
      slug: "realme-pad-x-tablet",
      lastedit_date: "2023-07-18T20:30:23.519190",
      overview: "",
      videos: "",
      description: "realme Pad X Tablet",
      youtube_videos: null,
      store_id: 1,
      main_category: 27,
      sub_category: 200,
      sub_sub_category: null,
      brand_name: 221,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "27999.0",
      variant_id: "6030",
      variant_name: " realme Pad X Tablet(Glowing Grey, 4GB+64GB)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/crazzy_hub_14.jpg",
      stock_sataus: "In-stock",
    },
    {
      id: 3625,
      Meta_Title: "Oppo Pad Air Tablet",
      Meta_Description: "Oppo Pad Air Tablet",
      Meta_Keyword: "Oppo Pad Air Tablet",
      bar_code: "1417470321402",
      bar_code_image:
        "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_vCBVRlp_69WNKLt.png",
      title: "OPPO Pad Air Tablet",
      HSN: "98652",
      sgst: 0.0,
      cgst: 0.0,
      igst: 0.0,
      quantity: 25.0,
      mrp: 34999.0,
      price: 19999.0,
      discount_percent: 42.86,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/store_prod/crazzy_hub_18.jpg",
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: true,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: true,
      admin_permission: "Approved",
      slug: "oppo-pad-air-tablet",
      lastedit_date: "2024-06-21T15:12:04.678788",
      overview: "<p>None</p>",
      videos: "<p>None</p>",
      description: "Oppo Pad Air Tablet",
      youtube_videos: null,
      store_id: 1,
      main_category: 27,
      sub_category: 200,
      sub_sub_category: null,
      brand_name: 225,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "19999.0",
      variant_id: "6028",
      variant_name: "Oppo Pad Air Tablet(Grey , 4GB+128GB)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/crazzy_hub_18.jpg",
      stock_sataus: "In-stock",
    },
    {
      id: 3622,
      Meta_Title: "MOTOROLA Tab G62 Tablet",
      Meta_Description: "MOTOROLA Tab G62 Tablet",
      Meta_Keyword: "MOTOROLA Tab G62 Tablet",
      bar_code: "8163762598634",
      bar_code_image:
        "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_BmyNZNG_Vqp91S4.png",
      title: "MOTOROLA Tab G62 Tablet",
      HSN: "98652",
      sgst: 0.0,
      cgst: 0.0,
      igst: 0.0,
      quantity: 100.0,
      mrp: 34000.0,
      price: 18499.0,
      discount_percent: 45.59,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_40_I1D6Idv_7mOIdKG.jpg",
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: true,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: true,
      admin_permission: "Approved",
      slug: "motorola-tab-g62-tablet",
      lastedit_date: "2023-07-18T20:30:45.608233",
      overview: "None",
      videos: "None",
      description: "MOTOROLA Tab G62 Tablet",
      youtube_videos: null,
      store_id: 1,
      main_category: 27,
      sub_category: 200,
      sub_sub_category: null,
      brand_name: 228,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "18499.0",
      variant_id: "6025",
      variant_name: "MOTOROLA Tab G62 Tablet(Frost Blue , 4GB+64GB)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/crazzy_hub_21.jpg",
      stock_sataus: "In-stock",
    },
    {
      id: 3619,
      Meta_Title: "Lenovo Tab M10 Tablet",
      Meta_Description: "Lenovo Tab M10 Tablet",
      Meta_Keyword: "Lenovo Tab M10 Tablet",
      bar_code: "4809691061224",
      bar_code_image:
        "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_WCMLSW0_FkPcpEG.png",
      title: "Lenovo Tab M10 Tablet",
      HSN: "98652",
      sgst: 0.0,
      cgst: 0.0,
      igst: 0.0,
      quantity: 100.0,
      mrp: 35000.0,
      price: 15800.0,
      discount_percent: 54.86,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/store_prod/reply_image_Qr0xfJn.jpg",
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: true,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: true,
      admin_permission: "Approved",
      slug: "lenovo-tab-m10-tablet",
      lastedit_date: "2023-07-18T20:30:51.605519",
      overview: "None",
      videos: "None",
      description: "Lenovo Tab M10 Tablet",
      youtube_videos: null,
      store_id: 1,
      main_category: 27,
      sub_category: 200,
      sub_sub_category: null,
      brand_name: 236,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "15800.0",
      variant_id: "6022",
      variant_name: "Lenovo Tab M10 Tablet(Platinum Grey , 2GB+32GB )",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/crazzy_hub_24.jpg",
      stock_sataus: "In-stock",
    },
    {
      id: 3615,
      Meta_Title:
        "SAMSUNG Galaxy Book Go Snapdragon 7c Gen 2 -Thin and Light Laptop",
      Meta_Description:
        "SAMSUNG Galaxy Book Go Snapdragon 7c Gen 2 -Thin and Light Laptop",
      Meta_Keyword:
        "SAMSUNG Galaxy Book Go Snapdragon 7c Gen 2 -Thin and Light Laptop",
      bar_code: "9434343647300",
      bar_code_image:
        "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_bN901qS_olZcYzX.png",
      title:
        "SAMSUNG Galaxy Book Go Snapdragon 7c Gen 2 -Thin and Light Laptop",
      HSN: "98652",
      sgst: 0.0,
      cgst: 0.0,
      igst: 0.0,
      quantity: 100.0,
      mrp: 47990.0,
      price: 47990.0,
      discount_percent: 0.0,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/store_prod/New_Project_8_CXclUvO_NxteecM.jpg",
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: true,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: true,
      admin_permission: "Approved",
      slug: "samsung-galaxy-book-go-snapdragon-7c-gen-2-thin-and-light-laptop",
      lastedit_date: "2023-07-18T20:30:09.795415",
      overview: "",
      videos: "",
      description:
        "SAMSUNG Galaxy Book Go Snapdragon 7c Gen 2 -Thin and Light Laptop",
      youtube_videos: null,
      store_id: 1,
      main_category: 27,
      sub_category: 195,
      sub_sub_category: null,
      brand_name: 220,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "47990.0",
      variant_id: "6041",
      variant_name:
        "SAMSUNG Galaxy Book Go Snapdragon 7c Gen 2 -Thin and Light Laptop(Silver,8GB + 512GB)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/New_Project_8_CXclUvO_NxteecM.jpg",
      stock_sataus: "In-stock",
    },
    {
      id: 3612,
      Meta_Title: "Lenovo Intel Core i5 12th Gen -Thin and Light Laptop",
      Meta_Description: "Lenovo Intel Core i5 12th Gen -Thin and Light Laptop",
      Meta_Keyword: "Lenovo Intel Core i5 12th Gen -Thin and Light Laptop",
      bar_code: "3789603651259",
      bar_code_image:
        "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_E3sa97u_EdOii3E.png",
      title: "Lenovo Intel Core i5 12th Gen -Thin and Light Laptop",
      HSN: "98652",
      sgst: 0.0,
      cgst: 0.0,
      igst: 0.0,
      quantity: 100.0,
      mrp: 105000.0,
      price: 92990.0,
      discount_percent: 11.44,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/store_prod/reply_image_LnigNl7.jpg",
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: true,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: true,
      admin_permission: "Approved",
      slug: "lenovo-intel-core-i5-12th-gen-thin-and-light-laptop",
      lastedit_date: "2023-07-18T20:30:58.851507",
      overview: "None",
      videos: "None",
      description: "Lenovo Intel Core i5 12th Gen -Thin and Light Laptop",
      youtube_videos: null,
      store_id: 1,
      main_category: 27,
      sub_category: 195,
      sub_sub_category: null,
      brand_name: 236,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "92990.0",
      variant_id: "6015",
      variant_name:
        "Lenovo Intel Core i5 12th Gen -Thin and Light Laptop(Onyx Grey , 16GB+512GB)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/crazzy.jpg",
      stock_sataus: "In-stock",
    },
    {
      id: 3609,
      Meta_Title: "Lenovo Intel Core i5 11th Gen - Gaming Laptop",
      Meta_Description: "Lenovo Intel Core i5 11th Gen - Gaming Laptop",
      Meta_Keyword: "Lenovo Intel Core i5 11th Gen - Gaming Laptop",
      bar_code: "2034132643598",
      bar_code_image:
        "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_NkQQSnV_awzR62t.png",
      title: "Lenovo Intel Core i5 11th Gen - Gaming Laptop",
      HSN: "98652",
      sgst: 0.0,
      cgst: 0.0,
      igst: 0.0,
      quantity: 100.0,
      mrp: 95090.0,
      price: 71990.0,
      discount_percent: 24.29,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/store_prod/reply_image_5Sr4qct.jpg",
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: true,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: true,
      admin_permission: "Approved",
      slug: "lenovo-intel-core-i5-11th-gen-gaming-laptop",
      lastedit_date: "2023-07-18T20:31:05.293535",
      overview: "None",
      videos: "None",
      description: "Lenovo Intel Core i5 11th Gen - Gaming Laptop",
      youtube_videos: null,
      store_id: 1,
      main_category: 27,
      sub_category: 198,
      sub_sub_category: null,
      brand_name: 236,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "71990.0",
      variant_id: "6012",
      variant_name:
        " Lenovo Intel Core i5 11th Gen - Gaming Laptop(Shadow Black , 8GB+512GB)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/reply_image_8FLmEfW.jpg",
      stock_sataus: "In-stock",
    },
    {
      id: 3605,
      Meta_Title:
        "DELL Inspiron Ryzen 5 Dual Core 3450U - Thin and Light Laptop",
      Meta_Description:
        "DELL Inspiron Ryzen 5 Dual Core 3450U - Thin and Light Laptop",
      Meta_Keyword:
        "DELL Inspiron Ryzen 5 Dual Core 3450U - Thin and Light Laptop",
      bar_code: "9652420231499",
      bar_code_image:
        "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_GSlVwBB_YsT1I7s.png",
      title: "DELL Inspiron Ryzen 5 Dual Core 3450U - Thin and Light Laptop",
      HSN: "98652",
      sgst: 0.0,
      cgst: 0.0,
      igst: 0.0,
      quantity: 10.0,
      mrp: 62422.0,
      price: 45890.0,
      discount_percent: 26.48,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/store_prod/crazzy_hub_37.jpg",
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: true,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: true,
      admin_permission: "Approved",
      slug: "dell-inspiron-ryzen-5-dual-core-3450u-thin-and-light-laptop",
      lastedit_date: "2023-07-18T20:14:55.800018",
      overview: "None",
      videos: "None",
      description:
        "DELL Inspiron Ryzen 5 Dual Core 3450U - Thin and Light Laptop",
      youtube_videos: null,
      store_id: 1,
      main_category: 27,
      sub_category: 195,
      sub_sub_category: null,
      brand_name: 235,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "45890.0",
      variant_id: "6008",
      variant_name: "DELL Inspiron Ryzen 5 Dual Core 3450U (Black, 8GB+512GB)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/crazzy_hub_37.jpg",
      stock_sataus: "In-stock",
    },
    {
      id: 3604,
      Meta_Title: "Lenovo IdeaPad Gaming Core i5 11th Gen Gaming Laptop",
      Meta_Description: "Lenovo IdeaPad Gaming Core i5 11th Gen Gaming Laptop",
      Meta_Keyword: "Lenovo IdeaPad Gaming Core i5 11th Gen Gaming Laptop",
      bar_code: "7033949775022",
      bar_code_image:
        "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_1SiXLIW_ICH2R9m.png",
      title: "Lenovo IdeaPad Gaming Core i5 11th Gen Gaming Laptop",
      HSN: "98652",
      sgst: 0.0,
      cgst: 0.0,
      igst: 0.0,
      quantity: 10.0,
      mrp: 92320.0,
      price: 56890.0,
      discount_percent: 38.38,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/store_prod/crazzy_hub_40.jpg",
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: true,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: true,
      admin_permission: "Approved",
      slug: "lenovo-ideapad-gaming-core-i5-11th-gen-gaming-laptop",
      lastedit_date: "2023-07-18T20:14:50.279169",
      overview: "None",
      videos: "None",
      description: "Lenovo IdeaPad Gaming Core i5 11th Gen Gaming Laptop",
      youtube_videos: null,
      store_id: 1,
      main_category: 27,
      sub_category: 198,
      sub_sub_category: null,
      brand_name: 236,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "56890.0",
      variant_id: "6007",
      variant_name:
        "Lenovo IdeaPad Gaming Core i5 11th Gen Gaming Laptop (Shadow Black , 8GB+512GB)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/crazzy_hub_40.jpg",
      stock_sataus: "In-stock",
    },
    {
      id: 3603,
      Meta_Title: "Lenovo Core i5 11th Gen -Thin and Light Laptop",
      Meta_Description: "Lenovo Core i5 11th Gen -Thin and Light Laptop",
      Meta_Keyword: "Lenovo Core i5 11th Gen -Thin and Light Laptop",
      bar_code: "9408631662832",
      bar_code_image:
        "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_WRVd7hE_5CTjQhj.png",
      title: "Lenovo Core i5 11th Gen -Thin and Light Laptop",
      HSN: "98652",
      sgst: 0.0,
      cgst: 0.0,
      igst: 0.0,
      quantity: 100.0,
      mrp: 92320.0,
      price: 56890.0,
      discount_percent: 38.38,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/store_prod/crazzy_hub_44.jpg",
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: true,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: true,
      admin_permission: "Approved",
      slug: "lenovo-core-i5-11th-gen-thin-and-light-laptop",
      lastedit_date: "2023-07-18T20:14:44.169318",
      overview: "None",
      videos: "None",
      description: "Lenovo Core i5 11th Gen -Thin and Light Laptop",
      youtube_videos: null,
      store_id: 1,
      main_category: 27,
      sub_category: 195,
      sub_sub_category: null,
      brand_name: 236,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "56890.0",
      variant_id: "6006",
      variant_name:
        "Lenovo Core i5 11th Gen -Thin and Light Laptop (Shadow Black, 8GB+512GB)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/crazzy_hub_44.jpg",
      stock_sataus: "In-stock",
    },
    {
      id: 3602,
      Meta_Title: "DELL Inspiron Core i3 11th Gen -Thin and Light Laptop",
      Meta_Description: "DELL Inspiron Core i3 11th Gen -Thin and Light Laptop",
      Meta_Keyword: "DELL Inspiron Core i3 11th Gen -Thin and Light Laptop",
      bar_code: "4879169115179",
      bar_code_image:
        "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_5SIleXy_IoqAxOn.png",
      title: "DELL Inspiron Core i3 11th Gen -Thin and Light Laptop",
      HSN: "98652",
      sgst: 0.0,
      cgst: 0.0,
      igst: 0.0,
      quantity: 100.0,
      mrp: 61202.0,
      price: 42890.0,
      discount_percent: 29.92,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/store_prod/crazzy_7_rQNkkRV.jpg",
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: true,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: true,
      admin_permission: "Approved",
      slug: "dell-inspiron-core-i3-11th-gen-thin-and-light-laptop",
      lastedit_date: "2023-07-18T20:14:37.778179",
      overview: "None",
      videos: "None",
      description: "DELL Inspiron Core i3 11th Gen -Thin and Light Laptop",
      youtube_videos: null,
      store_id: 1,
      main_category: 27,
      sub_category: 195,
      sub_sub_category: null,
      brand_name: 236,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "42890.0",
      variant_id: "6005",
      variant_name:
        "DELL Inspiron Core i3 11th Gen -Thin and Light Laptop ( Silver , 8GB+1TB)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/crazzy_7_rQNkkRV.jpg",
      stock_sataus: "In-stock",
    },
    {
      id: 3601,
      Meta_Title: "DELL Inspiron Core i5 11th Gen -Thin and Light Laptop",
      Meta_Description: "DELL Inspiron Core i5 11th Gen -Thin and Light Laptop",
      Meta_Keyword: "DELL Inspiron Core i5 11th Gen -Thin and Light Laptop",
      bar_code: "4259322334775",
      bar_code_image:
        "https://crazzyhub.s3.amazonaws.com/media/bar_code_image/barcode_unique_no_T21Yl28_tP2EPeJ.png",
      title: "DELL Inspiron Core i5 11th Gen -Thin and Light Laptop",
      HSN: "98652",
      sgst: 0.0,
      cgst: 0.0,
      igst: 0.0,
      quantity: 10.0,
      mrp: 76499.0,
      price: 72999.0,
      discount_percent: 4.58,
      image:
        "https://crazzyhub.s3.amazonaws.com/media/store_prod/crazzy_hub_48.jpg",
      is_wallet: false,
      is_bestseller: false,
      is_active_for_user: true,
      is_active_return: false,
      is_active_replacement: false,
      arriving_soon: false,
      show_for_user: true,
      admin_permission: "Approved",
      slug: "dell-inspiron-core-i5-11th-gen-thin-and-light-laptop",
      lastedit_date: "2023-07-18T20:14:31.868379",
      overview: "None",
      videos: "None",
      description: "DELL Inspiron Core i5 11th Gen -Thin and Light Laptop",
      youtube_videos: null,
      store_id: 1,
      main_category: 27,
      sub_category: 195,
      sub_sub_category: null,
      brand_name: 235,
      permission: 1,
      frequently_bought_together: [],
      whishlist_status: "No",
      add_to_cart_status: "No",
      actual_price: "72999.0",
      variant_id: "6004",
      variant_name:
        "DELL Inspiron Core i5 11th Gen -Thin and Light Laptop (Titan Grey , 8GB+512GB)",
      variant_image:
        "https://crazzyhub.s3.amazonaws.com/media/product_variant/crazzy_hub_48.jpg",
      stock_sataus: "In-stock",
    },
  ];

  // ⭐ Auto Scroll Every 5 Seconds (Left → Right → Loop)
  useEffect(() => {
    if (!product_deatils.length) return;

    const interval = setInterval(() => {
      const box = boxRef.current;
      if (!box) return;

      const maxScroll = box.scrollWidth - box.clientWidth;

      // END → jump to start
      if (box.scrollLeft >= maxScroll - 5) {
        box.scrollLeft = 0;
      } else {
        box.scrollLeft += 250;
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [product_deatils.length]);

  // ⭐ Manual Scroll Buttons
  const scrollLeft = () => {
    const box = boxRef.current;
    if (!box) return;

    box.scrollLeft -= 250;
  };

  const scrollRight = () => {
    const box = boxRef.current;
    if (!box) return;

    const maxScroll = box.scrollWidth - box.clientWidth;

    if (box.scrollLeft >= maxScroll - 5) {
      box.scrollLeft = 0;
    } else {
      box.scrollLeft += 250;
    }
  };

  return (
    <div className="w-full bg-white rounded-lg shadow p-3 grid grid-cols-1 lg:grid-cols-[28%_72%] gap-4">
      {/* LEFT SECTION IMAGE */}
      <div className="w-full h-full">
        <img
          src="https://crazzyhub.s3.amazonaws.com/media/maincat/image/laptop_fXiBXlk.jpg"
          alt="side-banner"
          className="w-full h-full object-cover rounded-lg"
        />
      </div>

      {/* RIGHT SECTION */}
      <div className="relative">
        {/* TOP TITLE ROW */}
        <div className="flex items-center justify-between px-2 mb-2">
          <h2 className="text-xl font-semibold text-gray-800">
            Laptop & Accessories
          </h2>

          <button className="text-blue-600 font-medium hover:underline">
            See All
          </button>
        </div>

        {/* LEFT ARROW */}
        <button
          onClick={scrollLeft}
          className="hidden lg:flex absolute left-0 top-[55%] -translate-y-1/2 bg-white shadow p-2 rounded-full z-20 hover:bg-gray-100"
        >
          ◀
        </button>

        {/* RIGHT ARROW */}
        <button
          onClick={scrollRight}
          className="hidden lg:flex absolute right-0 top-[55%] -translate-y-1/2 bg-white shadow p-2 rounded-full z-20 hover:bg-gray-100"
        >
          ▶
        </button>

        {/* CARD SCROLLER */}
        <div
          ref={boxRef}
          className="flex gap-4 overflow-x-auto scroll-smooth py-2 px-1 scrollbar-hide"
        >
          {product_deatils.map((item) => (
            <div
              key={item.id}
              className="
      min-w-[220px]
      rounded-xl
      p-4
      bg-gradient-to-br from-[#f8fbff] via-[#eef3ff] to-[#e3eaff]
      shadow-[0_4px_14px_rgba(0,0,0,0.08)]
      hover:shadow-[0_6px_20px_rgba(0,0,0,0.15)]
      hover:-translate-y-1
      transition-all duration-300
      border border-[#dbe3ff]
    "
            >
              <img
                src={item.variant_image}
                alt={item.title}
                className="w-full h-36 object-contain rounded-lg bg-white shadow-inner"
              />

              <h3 className="text-[14px] font-bold mt-2 text-gray-900 leading-tight line-clamp-2">
                {item.variant_name}
              </h3>

              <p
                className={`mt-2 text-[13px] font-semibold ${
                  item.stock_sataus === "In-stock"
                    ? "text-green-600"
                    : "text-red-500"
                }`}
              >
                {item.stock_sataus}
              </p>

              <span className="text-lg font-extrabold text-gray-900 mt-1 block">
                ₹{item.price}
              </span>

              <div className="flex items-center gap-2 text-xs mt-1">
                <span className="line-through text-gray-500">₹{item.mrp}</span>
                <span className="text-green-600 font-semibold">
                  {item.discount_percent}% Off
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Laptop;


